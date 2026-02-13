import prisma from "../../../providers/database/database.provider";

export namespace BookRepository {
  export const findBooks = async () => {
    return prisma.book.findMany({
      include: { category: true },
    });
  };

  export const findBookById = async (id: string) => {
    return prisma.book.findUnique({
      where: { id },
      include: { category: true },
    });
  };

  export const createBook = async (data: {
    category_id?: string;
    isbn?: string;
    title: string;
    author?: string;
    publisher?: string;
    publisher_year?: number;
    total_copies: number;
    available_copies: number;
  }) => {
    return prisma.book.create({
      data,
    });
  };

  export const updateBookById = async (id: string, data: {
    category_id?: string;
    isbn?: string;
    title?: string;
    author?: string;
    publisher?: string;
    publisher_year?: number;
    total_copies?: number;
    available_copies?: number;
  }) => {
    return prisma.book.update({
      where: { id },
      data,
    });
  };

  export const deleteBookById = async (id: string) => {
    return prisma.book.delete({
      where: { id },
    });
  };
}