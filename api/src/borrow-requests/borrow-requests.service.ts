import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { calculateFine } from './fine-calculator.js';
import { BORROW_STATUSES } from './dto/update-borrow-request.dto.js';

const FINE_RATE_PER_DAY = 100;
const LOAN_DAYS = 14;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, bookIds: number[]) {
    const books = await this.prisma.book.findMany({
      where: { id: { in: bookIds } },
      select: { id: true },
    });
    if (books.length !== bookIds.length) {
      throw new NotFoundException('One or more books were not found');
    }

    // One row per book, all created together or not at all
    return this.prisma.$transaction(
      bookIds.map((bookId) =>
        this.prisma.borrowRequest.create({
          data: { userId, bookId },
          include: { book: true },
        }),
      ),
    );
  }

  findMine(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      include: { book: true },
      orderBy: { requestedAt: 'desc' },
    });
  }

  findAll(status?: string) {
    if (status && !(BORROW_STATUSES as readonly string[]).includes(status)) {
      throw new BadRequestException('Invalid status filter');
    }
    return this.prisma.borrowRequest.findMany({
      where: status ? { status: status as (typeof BORROW_STATUSES)[number] } : {},
      include: {
        book: true,
        user: { select: { id: true, name: true, email: true } },
      },
      orderBy: { requestedAt: 'desc' },
    });
  }

  async updateStatus(id: number, status: (typeof BORROW_STATUSES)[number]) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });
    if (!request) throw new NotFoundException(`Borrow request ${id} not found`);

    const allowed: Record<string, string[]> = {
      PENDING: ['APPROVED', 'REJECTED'],
      APPROVED: ['RETURNED'],
      REJECTED: [],
      RETURNED: [],
    };
    if (!allowed[request.status].includes(status)) {
      throw new BadRequestException(
        `Cannot change status from ${request.status} to ${status}`,
      );
    }

    const now = new Date();
    if (status === 'APPROVED') {
      return this.prisma.borrowRequest.update({
        where: { id },
        data: {
          status,
          dueDate: new Date(now.getTime() + LOAN_DAYS * MS_PER_DAY),
        },
      });
    }
    if (status === 'RETURNED') {
      const fineAmount = request.dueDate
        ? calculateFine(request.dueDate, now, FINE_RATE_PER_DAY)
        : 0;
      return this.prisma.borrowRequest.update({
        where: { id },
        data: { status, returnedAt: now, fineAmount },
      });
    }
    return this.prisma.borrowRequest.update({ where: { id }, data: { status } });
  }
}