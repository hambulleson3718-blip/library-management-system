import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Patch,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';

import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard'; 
import { Roles } from '../auth/roles.decorator';

@Controller('books') 
export class BooksController {
  @Get('statistics')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('LIBRARIAN')
getBookStatistics() {
  return this.booksService.getBookStatistics();
}

  constructor(private readonly booksService: BooksService) {}

  // Only LIBRARIANS can create books
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  @Post()
  create(@Body() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }

  // Anyone can retrieve all books
  @Get()
  findAll(@Query('genreId') genreId?: string, @Query ('search') search?: string, ) {
    return this.booksService.findAll(genreId,search);
  }
  
  // Anyone can retrieve one book
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.booksService.findOne(id);
  }

  // Only LIBRARIANS can update books
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateBookDto: UpdateBookDto,
  ) {
    return this.booksService.update(id, updateBookDto);
  }

  // Only LIBRARIANS can delete books
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.booksService.remove(id);
  }
}
 