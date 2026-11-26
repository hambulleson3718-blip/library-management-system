import { Module } from '@nestjs/common';

import { BorrowsController } from './borrows.controller';
import { BorrowsService } from './borrows.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [BorrowsController],
  providers: [BorrowsService],
})
export class BorrowsModule {}  

