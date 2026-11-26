import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  async getBookStatistics() {
  const [
    totalBooks,
    borrowedBooks,
    totalGenres,
  ] = await Promise.all([
    this.prisma.book.count(),

    this.prisma.borrow.count({
      where: {
        returnedAt: null,
      },
    }),

    this.prisma.genre.count(),
  ]);

  const availableBooks = totalBooks - borrowedBooks;

  return {
    totalBooks,
    availableBooks,
    borrowedBooks,
    totalGenres,
  };
}     

  constructor(private prisma: PrismaService) {}
  async remove(id: string) {
  await this.findOne(id);

  return this.prisma.book.delete({
    where: { id },
  });
}

  // Create a new book
  async create(createBookDto: CreateBookDto) {
    return this.prisma.book.create({
      data: {
        title: createBookDto.title,
        author: createBookDto.author,
        isbn: createBookDto.isbn,
        totalCopies: createBookDto.totalCopies,
        genreId: createBookDto.genreId,
      },
    });
  }

  // Retrieve all books
  async findAll() {
  const books = await this.prisma.book.findMany({
    include: {
      genre: true,
      borrows: {
        where: {
          returnedAt: null,
        },
        select: {
          id: true,
        },
      },
    },
  });

  return books.map((book) => ({
    id: book.id,
    title: book.title,
    author: book.author,
    isbn: book.isbn,
    genre: book.genre,
    available: book.borrows.length === 0,
  }));
}

  // Retrieve one book by ID
  async findOne(id: string) {
    const book = await this.prisma.book.findUnique({
      where: { id },
      include: {
        genre: true,
      },
    });

    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    return book;
  }

  // Update a book
  async update(id: string, updateBookDto: UpdateBookDto) {
    await this.findOne(id);

    return this.prisma.book.update({
      where: { id },
      data: updateBookDto,
      include: {
        genre: true,
      },
    });
  }
}