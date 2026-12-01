import { IsIn } from 'class-validator';

export const BORROW_STATUSES = [
  'PENDING',
  'APPROVED',
  'REJECTED',
  'RETURNED',
] as const;

export class UpdateBorrowRequestDto {
  @IsIn(BORROW_STATUSES)
  status: (typeof BORROW_STATUSES)[number];
}