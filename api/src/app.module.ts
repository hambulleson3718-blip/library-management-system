import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { BooksModule } from './books/books.module';
import { GenresModule } from './genres.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { BorrowsModule } from './borrows/borrows.module';
import { FinesModule } from './fines/fines.module';

@Module({
  imports: [
    PrismaModule,
    BooksModule,
    GenresModule,
    AuthModule,
    UsersModule,
    BorrowsModule,
    FinesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}