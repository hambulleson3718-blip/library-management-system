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
  { title: 'The Silent River', author: 'A. Writer', genre: 'Fiction', isbn: '9780000000001' },
  { title: 'The Lost Kingdom', author: 'B. Author', genre: 'Fiction', isbn: '9780000000002' },
  { title: 'Beyond the Horizon', author: 'C. Writer', genre: 'Fiction', isbn: '9780000000003' },
  { title: 'The Hidden Garden', author: 'D. Author', genre: 'Fiction', isbn: '9780000000004' },

  { title: 'Exploring the Universe', author: 'E. Scientist', genre: 'Science', isbn: '9780000000005' },
  { title: 'The World of Chemistry', author: 'F. Scientist', genre: 'Science', isbn: '9780000000006' },
  { title: 'Understanding Biology', author: 'G. Scientist', genre: 'Science', isbn: '9780000000007' },
  { title: 'Physics Around Us', author: 'H. Scientist', genre: 'Science', isbn: '9780000000008' },

  { title: 'Ancient Civilizations', author: 'I. Historian', genre: 'History', isbn: '9780000000009' },
  { title: 'The History of Africa', author: 'J. Historian', genre: 'History', isbn: '9780000000010' },
  { title: 'Great Historical Events', author: 'K. Historian', genre: 'History', isbn: '9780000000011' },
  { title: 'World History Explained', author: 'L. Historian', genre: 'History', isbn: '9780000000012' },

  { title: 'Introduction to Computing', author: 'M. Developer', genre: 'Technology', isbn: '9780000000013' },
  { title: 'The Digital World', author: 'N. Developer', genre: 'Technology', isbn: '9780000000014' },
  { title: 'Understanding Artificial Intelligence', author: 'O. Developer', genre: 'Technology', isbn: '9780000000015' },
];

  for (const book of books) {
  const genre = genres.find((g) => g.name === book.genre);

  if (!genre) {
    throw new Error(`Genre not found: ${book.genre}`);
  }

  await prisma.book.upsert({
    where: {
      isbn: book.isbn,
    },
    update: {},
    create: {
      title: book.title,
      author: book.author,
      isbn: book.isbn,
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