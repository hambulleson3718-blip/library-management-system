import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create genres
  const genres = await Promise.all([
    prisma.genre.upsert({
      where: { name: 'Fiction' },
      update: {},
      create: { name: 'Fiction' },
    }),
    prisma.genre.upsert({
      where: { name: 'Science' },
      update: {},
      create: { name: 'Science' },
    }),
    prisma.genre.upsert({
      where: { name: 'History' },
      update: {},
      create: { name: 'History' },
    }),
    prisma.genre.upsert({
      where: { name: 'Technology' },
      update: {},
      create: { name: 'Technology' },
    }),
  ]);

  const books = [
    { title: 'The Silent River', author: 'A. Writer', genre: 'Fiction' },
    { title: 'The Lost Kingdom', author: 'B. Author', genre: 'Fiction' },
    { title: 'Beyond the Horizon', author: 'C. Writer', genre: 'Fiction' },
    { title: 'The Hidden Garden', author: 'D. Author', genre: 'Fiction' },

    { title: 'Exploring the Universe', author: 'E. Scientist', genre: 'Science' },
    { title: 'The World of Chemistry', author: 'F. Scientist', genre: 'Science' },
    { title: 'Understanding Biology', author: 'G. Scientist', genre: 'Science' },
    { title: 'Physics Around Us', author: 'H. Scientist', genre: 'Science' },

    { title: 'Ancient Civilizations', author: 'I. Historian', genre: 'History' },
    { title: 'The History of Africa', author: 'J. Historian', genre: 'History' },
    { title: 'Great Historical Events', author: 'K. Historian', genre: 'History' },
    { title: 'World History Explained', author: 'L. Historian', genre: 'History' },

    { title: 'Introduction to Computing', author: 'M. Developer', genre: 'Technology' },
    { title: 'The Digital World', author: 'N. Developer', genre: 'Technology' },
    { title: 'Understanding Artificial Intelligence', author: 'O. Developer', genre: 'Technology' },
  ];

  for (const book of books) {
    const genre = genres.find((g) => g.name === book.genre);

    if (!genre) {
      throw new Error(`Genre not found: ${book.genre}`);
    }

    await prisma.book.create({
      data: {
        title: book.title,
        author: book.author,
        genre: {
          connect: { id: genre.id },
        },
      },
    });
  }

  console.log('Seed completed: 4 genres and 15 books created.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });