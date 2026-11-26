import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BorrowsService { async getBorrowStatistics() {
  const now = new Date();

  const [
    totalBorrowed,
    totalOverdue,
    totalReturned,
    activeBorrowers,
  ] = await Promise.all([
    this.prisma.borrow.count({
      where: { returnedAt: null },
    }),

    this.prisma.borrow.count({
      where: {
        returnedAt: null,
        dueDate: { lt: now },
      },
    }),

    this.prisma.borrow.count({
      where: {
        returnedAt: { not: null },
      },
    }),

    this.prisma.borrow.findMany({
      where: { returnedAt: null },
      distinct: ['userId'],
      select: { userId: true },
    }),
  ]);

  return {
    totalBorrowed,
    totalOverdue,
    totalReturned,
    activeBorrowers: activeBorrowers.length,
  };
}
  async getOverdueBorrows() {
  return this.prisma.borrow.findMany({
    where: {
      dueDate: {
        lt: new Date(),
      },
      returnedAt: null,
    },
    include: {
      user: {
        select: {
          id: true,
          email: true,
        },
      },
      book: true,
    },
    orderBy: {
      dueDate: 'asc',
    },
  });
} 
  async getAllBorrows() {
  return this.prisma.borrow.findMany({
    include: {
      user: {
        select: {
          id: true,
          email: true,
        },
      },
      book: true,
    },
    orderBy: {
      borrowedAt: 'desc',
    },
  });
}

  async returnBook(borrowId: string, userId: string) {
  // 1. Find the borrowing record
  const borrow = await this.prisma.borrow.findUnique({
    where: { id: borrowId },
  });

  // 2. Check whether the borrowing record exists
  if (!borrow) {
    throw new NotFoundException('Borrowing record not found');
  }

  // 3. Ensure the logged-in user owns this borrowing
  if (borrow.userId !== userId) {
    throw new BadRequestException(
      'You cannot return another users borrowed book',
    );
  }

  // 4. Check whether the book has already been returned
  if (borrow.returnedAt) {
    throw new BadRequestException(
      'This book has already been returned',
    );
  }

  // 5. Record the return date
  return this.prisma.borrow.update({
    where: { id: borrowId },
    data: {
      returnedAt: new Date(),
    },
  });
}
async getMyHistory(userId: string) {
  return this.prisma.borrow.findMany({
    where: {
      userId: userId,
    },
    include: {
      book: true,
    },
    orderBy: {
      borrowedAt: 'desc',
    },
  });
}
  constructor(private prisma: PrismaService) {}

  async borrowBook(userId: string, bookId: string) {
    // 1. Check whether the book exists
    const book = await this.prisma.book.findUnique({
      where: { id: bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    // 2. Check whether the book is already borrowed
    const existingBorrow = await this.prisma.borrow.findFirst({
      where: {
        bookId,
        returnedAt: null,
      },
    });

    if (existingBorrow) {
      throw new BadRequestException(
        'This book is currently borrowed',
      );
    }

    // 3. Set the due date (14 days)
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    // 4. Create borrowing record
    return this.prisma.borrow.create({
      data: {
        user: {
          connect: { id: userId },
        },
        book: {
          connect: { id: bookId },
        },
        dueDate,
      },
    });
  }
}
