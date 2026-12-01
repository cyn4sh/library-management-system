# Library Management System

A full-stack library management system. This repository contains a NestJS API with a PostgreSQL database managed through Prisma (catalog CRUD and JWT authentication with roles), and a React client for browsing and searching the catalog.

## Assignment Files (Week 1: Design & Migrate Your Library Schema)

| Requirement | File |
| --- | --- |
| `Role` enum (`PATRON`, `LIBRARIAN`), `User` model using it, `Genre` model, `Book` model with `genreId` foreign key and `@relation` | [api/prisma/schema.prisma](https://github.com/cyn4sh/library-management-system/blob/main/api/prisma/schema.prisma) |
| Seed script: 4 genres and 16 books | [api/prisma/seed.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/prisma/seed.ts) |
| `PrismaService` extends `PrismaClient`, implements `OnModuleInit`, calls `this.$connect()` | [api/src/prisma/prisma.service.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/prisma/prisma.service.ts) |
| `DATABASE_URL` placeholder, no real credentials | [api/.env.example](https://github.com/cyn4sh/library-management-system/blob/main/api/.env.example) |
| Schema decisions: why `Book` references `Genre` | [Schema Decisions](#schema-decisions) below |
| Migration applied to hosted PostgreSQL | [api/prisma/migrations/20261104143143_init/migration.sql](https://github.com/cyn4sh/library-management-system/blob/main/api/prisma/migrations/20261104143143_init/migration.sql) |

## Assignment Files (Week 2: Complete Book API, Auth & Authorization)

| Requirement | File |
| --- | --- |
| Full CRUD for `Genre` (create, findAll, findOne, update, remove) | [genres.controller.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/genres/genres.controller.ts), [genres.service.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/genres/genres.service.ts), [genres.module.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/genres/genres.module.ts) |
| `class-validator` decorators on every book field | [api/src/books/dto/create-book.dto.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/books/dto/create-book.dto.ts) |
| `GET /books` reads `genreId`, `search`, `page`, `limit` from `@Query()`; create, update and delete are guarded | [api/src/books/books.controller.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/books/books.controller.ts) |
| `findAll()` builds a Prisma `where` clause and applies `skip`/`take` | [api/src/books/books.service.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/books/books.service.ts) |
| `POST /auth/register` and `POST /auth/login`, passwords hashed with bcrypt | [auth.controller.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/auth/auth.controller.ts), [auth.service.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/auth/auth.service.ts), [auth.module.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/auth/auth.module.ts) |
| `JwtStrategy` verifies tokens using `JWT_SECRET`; `JwtAuthGuard` extends `AuthGuard('jwt')` | [jwt.strategy.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/auth/jwt.strategy.ts), [jwt-auth.guard.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/auth/jwt-auth.guard.ts) |
| `@Roles()` decorator and `RolesGuard` checking `req.user.role` | [roles.decorator.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/auth/roles.decorator.ts), [roles.guard.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/auth/roles.guard.ts) |
| Global `ValidationPipe({ whitelist: true })` and `enableCors()` | [api/src/main.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/main.ts) |
| Postman collection with a request for every endpoint | [docs/postman_collection.json](https://github.com/cyn4sh/library-management-system/blob/main/docs/postman_collection.json) |
| Migration adding `password`, `isbn` and `totalCopies` | [api/prisma/migrations/20261113073206_add_auth_and_book_fields/migration.sql](https://github.com/cyn4sh/library-management-system/blob/main/api/prisma/migrations/20261113073206_add_auth_and_book_fields/migration.sql) |

## Assignment Files (Week 3: Build the Library Catalog & Search)

| Requirement | File |
| --- | --- |
| `<App />` wrapped in `<BrowserRouter>` | [client/src/main.jsx](https://github.com/cyn4sh/library-management-system/blob/main/client/src/main.jsx) |
| Routes for `/` and `/books/:id` | [client/src/App.jsx](https://github.com/cyn4sh/library-management-system/blob/main/client/src/App.jsx) |
| Home page rendering `BookGrid`, `SearchBar` and a genre filter, holding the shared filter state | [client/src/pages/HomePage.jsx](https://github.com/cyn4sh/library-management-system/blob/main/client/src/pages/HomePage.jsx) |
| `BookGrid` fetches `GET /books` with `genreId` and `search`, with loading, error and empty states | [client/src/components/BookGrid.jsx](https://github.com/cyn4sh/library-management-system/blob/main/client/src/components/BookGrid.jsx) |
| `BookCard` renders one book, used with `key` set to the book's id | [client/src/components/BookCard.jsx](https://github.com/cyn4sh/library-management-system/blob/main/client/src/components/BookCard.jsx) |
| `SearchBar` debounces input with `setTimeout` and cleanup before calling `onSearch` | [client/src/components/SearchBar.jsx](https://github.com/cyn4sh/library-management-system/blob/main/client/src/components/SearchBar.jsx) |
| `BookDetail` reads the id with `useParams()` and fetches `GET /books/:id` | [client/src/pages/BookDetail.jsx](https://github.com/cyn4sh/library-management-system/blob/main/client/src/pages/BookDetail.jsx) |
| `VITE_API_URL` pointing at the NestJS backend | [client/.env](https://github.com/cyn4sh/library-management-system/blob/main/client/.env) |

## Assignment Files (Week 4: Reading List, Auth Flow & Space Booking Form)

| Requirement | File |
| --- | --- |
| Reading list reducer (`ADD_BOOK`, `REMOVE_BOOK`, `CLEAR_LIST`) persisted to and restored from `localStorage` | [client/src/context/ReadingListContext.jsx](https://github.com/cyn4sh/library-management-system/blob/main/client/src/context/ReadingListContext.jsx) |
| Routes wrapped in `<ReadingListProvider>` | [client/src/App.jsx](https://github.com/cyn4sh/library-management-system/blob/main/client/src/App.jsx) |
| Controlled login and register forms posting to `/auth/login` and `/auth/register`, storing the JWT in `localStorage` | [LoginPage.jsx](https://github.com/cyn4sh/library-management-system/blob/main/client/src/pages/LoginPage.jsx), [RegisterPage.jsx](https://github.com/cyn4sh/library-management-system/blob/main/client/src/pages/RegisterPage.jsx) |
| Protected route redirecting to `/login` when there is no token | [client/src/components/ProtectedRoute.jsx](https://github.com/cyn4sh/library-management-system/blob/main/client/src/components/ProtectedRoute.jsx) |
| Space booking form with a space dropdown and date, start and end time inputs | [client/src/pages/SpaceBookingPage.jsx](https://github.com/cyn4sh/library-management-system/blob/main/client/src/pages/SpaceBookingPage.jsx) |
| Navbar showing the reading list count | [client/src/components/Navbar.jsx](https://github.com/cyn4sh/library-management-system/blob/main/client/src/components/Navbar.jsx) |

## Assignment Files (Week 5: Borrow Tracking, Space Booking & Admin Routes)

| Requirement | File |
| --- | --- |
| `BorrowStatus` and `BookingStatus` enums, `BorrowRequest`, `Space` and `Booking` models | [api/prisma/schema.prisma](https://github.com/cyn4sh/library-management-system/blob/main/api/prisma/schema.prisma) |
| Migration adding the new tables | [migration.sql](https://github.com/cyn4sh/library-management-system/blob/main/api/prisma/migrations/20261201080141_add_borrow_requests_and_bookings/migration.sql) |
| `POST /borrow-requests` creates one request per book; librarian-only `PATCH /borrow-requests/:id` updates status and computes `fineAmount` on a late return | [borrow-requests.controller.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/borrow-requests/borrow-requests.controller.ts), [borrow-requests.service.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/borrow-requests/borrow-requests.service.ts), [borrow-requests.module.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/borrow-requests/borrow-requests.module.ts), [create-borrow-request.dto.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/borrow-requests/dto/create-borrow-request.dto.ts) |
| `POST /bookings` runs a `findFirst` conflict check and throws `ConflictException` on overlap | [bookings.controller.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/bookings/bookings.controller.ts), [bookings.service.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/bookings/bookings.service.ts), [bookings.module.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/bookings/bookings.module.ts), [create-booking.dto.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/bookings/dto/create-booking.dto.ts) |
| Pure, typed `calculateFine(dueDate, returnDate, ratePerDay)` | [fine-calculator.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/borrow-requests/fine-calculator.ts) |
| Unit tests for on-time, late and partial-day returns (run with Vitest, which uses Jest-compatible syntax; `npm test` in `api/`) | [fine-calculator.spec.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/borrow-requests/fine-calculator.spec.ts) |
| Admin routes: `GET /borrow-requests` and `GET /bookings` (librarian only) | [borrow-requests.controller.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/borrow-requests/borrow-requests.controller.ts), [bookings.controller.ts](https://github.com/cyn4sh/library-management-system/blob/main/api/src/bookings/bookings.controller.ts) |

## Tech Stack

- NestJS and TypeScript (backend)
- PostgreSQL, hosted on Supabase
- Prisma 7 (schema, migrations, client)
- `class-validator` and `class-transformer` (request validation)
- `@nestjs/jwt`, `@nestjs/passport` and `passport-jwt` (authentication)
- `bcrypt` (password hashing)
- React 19 with Vite and JavaScript (`.jsx`) for the client
- React Router (routing) and Tailwind CSS v4 (styling)

## Project Structure

```
library-management-system/
├── api/
│   ├── prisma/
│   │   ├── schema.prisma     # Data models
│   │   ├── seed.ts           # Sample genres and books
│   │   └── migrations/       # SQL migrations
│   ├── src/
│   │   ├── prisma/           # PrismaModule and PrismaService
│   │   ├── genres/           # Genre CRUD
│   │   ├── books/            # Book CRUD, search and pagination
│   │   ├── auth/             # Register, login, JWT strategy, guards
│   │   └── main.ts           # ValidationPipe and CORS
│   └── .env.example          # Environment variable template
├── client/
│   ├── src/
│   │   ├── pages/            # Home, BookDetail, Login, Register, SpaceBooking
│   │   ├── components/       # BookGrid, BookCard, SearchBar, Navbar, ProtectedRoute, ReadingListButton
│   │   ├── context/          # ReadingListContext
│   │   ├── lib/              # Token helpers (localStorage)
│   │   ├── App.jsx           # Routes
│   │   ├── main.jsx          # BrowserRouter
│   │   └── index.css         # Tailwind theme
│   └── .env                  # VITE_API_URL
├── docs/
│   └── postman_collection.json
└── README.md
```

## Getting Started

### API

1. Install dependencies:

   ```bash
   cd api
   npm install
   ```

2. Create your environment file from the template and fill in your own values:

   ```bash
   cp .env.example .env
   ```

3. Generate a JWT secret and put it in `.env` as `JWT_SECRET`:

   ```bash
   openssl rand -hex 32
   ```

4. Apply the migrations and generate the Prisma client:

   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. Seed the database with 4 genres and 16 books:

   ```bash
   npx tsx prisma/seed.ts
   ```

   The seed clears existing books before inserting, so it is safe to run more than once. Each book gets a generated ISBN and 3 copies.

6. Start the API:

   ```bash
   npm run start:dev
   ```

   The API listens on `http://localhost:3000`.

### Client

1. In a second terminal, install dependencies:

   ```bash
   cd client
   npm install
   ```

2. Check that `client/.env` points at your API (the default is `VITE_API_URL=http://localhost:3000`).

3. Start the client:

   ```bash
   npm run dev
   ```

   The client runs on `http://localhost:5173`. The API must be running for the catalog to load.

## Client Features

- Responsive catalog grid of book cards, with typographic covers coloured by genre
- Book detail page at `/books/:id` showing title, author, genre, year, ISBN and copies
- Genre filter and a live search bar (title or author), debounced by 400 ms
- Skeleton loading, a clear error message and an empty state for searches with no results
- Reading list with add, remove and clear, kept in `localStorage` so it survives a refresh
- Register and login forms wired to the API, with the JWT stored in `localStorage`
- Protected `/booking` route that redirects to the login page when there is no token
- Space booking form (space, date, start and end time). Bookings are not sent to the API yet, because it has no bookings endpoint.

## API Endpoints

| Method | Path | Access | Description |
| --- | --- | --- | --- |
| POST | `/auth/register` | Public | Create an account. New users are `PATRON`. |
| POST | `/auth/login` | Public | Returns an `access_token` (JWT). |
| GET | `/genres` | Public | List all genres. |
| GET | `/genres/:id` | Public | Get one genre. |
| POST | `/genres` | Public | Create a genre. |
| PATCH | `/genres/:id` | Public | Update a genre. |
| DELETE | `/genres/:id` | Public | Delete a genre (fails if it still has books). |
| GET | `/books` | Public | List books with filtering, search and pagination. |
| GET | `/books/:id` | Public | Get one book. |
| POST | `/books` | `LIBRARIAN` | Create a book. |
| PATCH | `/books/:id` | `LIBRARIAN` | Update a book. |
| DELETE | `/books/:id` | `LIBRARIAN` | Delete a book. |
| POST | `/borrow-requests` | Logged in | Create one request per id in `bookIds`. |
| GET | `/borrow-requests/mine` | Logged in | List your own requests. |
| GET | `/borrow-requests` | `LIBRARIAN` | List all requests, optional `status` filter. |
| PATCH | `/borrow-requests/:id` | `LIBRARIAN` | Update status. Approval sets a due date; a return calculates the fine. |
| POST | `/bookings` | Logged in | Book a space. Returns 409 if the time overlaps a confirmed booking. |
| GET | `/bookings/mine` | Logged in | List your own bookings. |
| GET | `/bookings` | `LIBRARIAN` | List all bookings. |

### Borrowing and booking rules

- A request moves `PENDING` to `APPROVED` or `REJECTED`, then `APPROVED` to `RETURNED`. Any other change returns 400.
- Approval sets the due date to 14 days later.
- Fine: 100 per late day, and a partly late day counts as a full day. On-time returns cost 0.
- Two bookings overlap when they share a space, the new start is before the existing end, and the new end is after the existing start. Cancelled bookings are ignored, and back-to-back bookings are allowed.

### Listing books

`GET /books` accepts these query parameters:

| Parameter | Description |
| --- | --- |
| `genreId` | Only books in this genre. |
| `search` | Case-insensitive match on title or author. |
| `page` | Page number, starting at 1 (default 1). |
| `limit` | Books per page (default 10, maximum 100). |

The response has a `data` array and a `meta` object with `total`, `page`, `limit` and `totalPages`.

### Authentication

Send the token from `/auth/login` in the `Authorization` header as `Bearer <token>`. Create, update and delete routes for books return `401` without a valid token and `403` for a token that does not belong to a `LIBRARIAN`.

Registration always creates a `PATRON`, because the `role` field is stripped from the request. To promote an account to librarian, update the row directly in the database:

```sql
UPDATE "User" SET role = 'LIBRARIAN' WHERE email = 'someone@example.com';
```

The user must log in again afterwards, because the role is stored inside the token.

### Postman

Import `docs/postman_collection.json` into Postman. Run **Login** first: it saves the token into a collection variable that the guarded requests use automatically.

## Data Models

| Model | Purpose |
| --- | --- |
| `User` | A library member. Has a hashed `password` and a `role` of `PATRON` (default) or `LIBRARIAN`. |
| `Genre` | A book category, such as Fiction or Science. Names are unique. |
| `Book` | A catalog entry with a unique `isbn`, `totalCopies`, and `publicationYear`. Belongs to exactly one `Genre` through `genreId`. |

## Schema Decisions

### Why `Book` references `Genre` instead of embedding it

Each `Book` stores only a `genreId`, a foreign key pointing to a row in the `Genre` table. It does not carry a copy of the genre inside the book record. This was chosen for these reasons:

- **One source of truth.** A genre's name is stored once. Renaming "Science" to "Natural Science" is a single update, and every book reflects it. With embedding, the same change would mean editing every book record.
- **No inconsistent duplicates.** Embedded genre text invites variants like "Fiction", "fiction" and "Fictoin". With a reference, a genre exists once and books point to it.
- **Integrity enforced by the database.** The foreign key means a book cannot point to a genre that does not exist, and a genre that still has books cannot be removed by accident.
- **Natural queries.** Listing all books in a genre, or counting books per genre, is a simple join on `genreId`. This is the kind of one-to-many relationship (one genre, many books) that relational databases are designed for.
- **Genres can grow.** If genres later gain a description or a cover image, that data lives in one place and no book records change.

Every book must have a genre, so `genreId` is required and the relation is not optional.

### Why `Role` is an enum

`Role` is a database enum with two allowed values, `PATRON` and `LIBRARIAN`. This prevents invalid values such as a misspelled role, and new users default to `PATRON`.

### Why `PrismaService` is a shared provider

`PrismaService` extends `PrismaClient` and is exported from `PrismaModule`, so one shared database connection is injected wherever it is needed instead of each part of the app creating its own.

### Why passwords are hashed and logins give one error

Passwords are hashed with bcrypt before saving, so the database never holds a usable password. Login returns the same "Invalid email or password" error for an unknown email and a wrong password, so an attacker cannot tell which accounts exist.

## Environment Variables

| Variable | Where | Description |
| --- | --- | --- |
| `DATABASE_URL` | `api/.env` | PostgreSQL connection string. See `api/.env.example` for the format. Never commit the real value. |
| `JWT_SECRET` | `api/.env` | Secret used to sign and verify JWTs. Generate it with `openssl rand -hex 32`. Never commit the real value. |
| `VITE_API_URL` | `client/.env` | Address of the API, `http://localhost:3000` by default. This file is committed on purpose: Vite sends `VITE_` values to the browser, so never put a secret in it. |