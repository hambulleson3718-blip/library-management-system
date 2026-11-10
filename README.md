# Library Management System

A library management system API built using NestJS, Prisma ORM and PostgreSQL.

## Technologies Used

- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- Neon Database

## Database Models

The database contains three main models:

1. **User:** Stores library users and their roles.
2. **Genre:** Stores book categories.
3. **Book:** Stores book information and references its genre.

## Schema Decisions

The Book model references the Genre model through a foreign key called `genreId` instead of embedding genre information directly inside each book.

This design was chosen because:

- It avoids repeating genre names across multiple book records.
- It maintains data consistency.
- It makes it easier to update genre information.
- It establishes a clear one-to-many relationship: one genre can have many books, while each book belongs to one genre.

The User model uses a Role enum with two possible values: PATRON and LIBRARIAN. This ensures that user roles are restricted to predefined values.