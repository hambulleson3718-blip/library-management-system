import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Patch,
  Param,
  Get,
} from '@nestjs/common';

import { BorrowsService } from './borrows.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import {Roles} from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@Controller('borrows')
@UseGuards(JwtAuthGuard)
export class BorrowsController { 
  @Get('statistics')
@UseGuards(RolesGuard)
@Roles('LIBRARIAN')
getBorrowStatistics() {
  return this.borrowsService.getBorrowStatistics();
}

  @Get('overdue')
@UseGuards(RolesGuard)
@Roles('LIBRARIAN')
getOverdueBorrows() {
  return this.borrowsService.getOverdueBorrows();
}
  @Get()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('LIBRARIAN')
getAllBorrows() {
  return this.borrowsService.getAllBorrows();
}

  @Get('my-history')
getMyHistory(@Request() req: any) {
  const userId = req.user.userId;

  return this.borrowsService.getMyHistory(userId);
}
  @Patch(':id/return')
returnBook(
  @Param('id') borrowId: string,
  @Request() req:any,
) {
  const userId = req.user.userId;

  return this.borrowsService.returnBook(
    borrowId,
    userId,
  );
}
  constructor(private readonly borrowsService: BorrowsService) {}

  @Post()
  borrowBook(
    @Request() req:any,
    @Body('bookId') bookId: string,
  ) {
    const userId = req.user.userId;

    return this.borrowsService.borrowBook(userId, bookId);
  }
}    