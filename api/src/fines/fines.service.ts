import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FinesService {
  constructor(private prisma: PrismaService) {}

  async calculateFine(borrowId: string) {
    const borrow = await this.prisma.borrow.findUnique({
      where: { id: borrowId },
    });

    if (!borrow) {
      throw new NotFoundException('Borrow record not found');
    }

    const now = new Date();

    const endDate = borrow.returnedAt
      ? borrow.returnedAt
      : now;

    const overdueDays = Math.max(
      0,
      Math.ceil(
        (endDate.getTime() - borrow.dueDate.getTime()) /
          (1000 * 60 * 60 * 24),
      ),
    );

    const amount = overdueDays * 5;

    if (amount === 0) {
      return {
        borrowId,
        overdueDays,
        amount: 0,
        message: 'No fine applicable',
      };
    } 
    return this.prisma.fine.upsert({
      where: { borrowId },
      update: { amount },
      create: {
        borrowId,
        amount,
      },
    });
  }
async getAllFines() {
  return this.prisma.fine.findMany({
    include: {
      borrow: {
        include: {
          user: {
            select: {
              id: true,
              email: true,
            },
          },
          book: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}
async getMyFines(userId: string) {
  return this.prisma.fine.findMany({
    where: {
      borrow: {
        userId,
      },
    },
    include: {
      borrow: {
        include: {
          book: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}
async recordPayment(fineId: string, paymentAmount: number) {
  const fine = await this.prisma.fine.findUnique({
    where: { id: fineId },
  });

  if (!fine) {
    throw new NotFoundException('Fine record not found');
  }

  if (!Number.isInteger(paymentAmount) || paymentAmount <= 0) {
    throw new BadRequestException(
      'Payment amount must be a positive whole number',
    );
  }

  const balance = fine.amount - fine.paidAmount;

  if (paymentAmount > balance) {
    throw new BadRequestException(
      'Payment exceeds outstanding balance',
    );
  }

  return this.prisma.fine.update({
    where: { id: fineId },
    data: {
      paidAmount: {
        increment: paymentAmount,
      },
    },
  });
} 
}