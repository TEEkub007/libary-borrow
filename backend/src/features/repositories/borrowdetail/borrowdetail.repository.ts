import prisma from "../../../providers/database/database.provider";

export namespace BorrowDetailRepository {
  export const findBorrowDetails = async () => {
    return prisma.borrowDetail.findMany({
      include: { borrow: true, book: true },
    });
  };

  export const createBorrowDetail = async (data: {
    borrow_id?: string;
    book_id?: string;
  }) => {
    return prisma.borrowDetail.create({
      data,
    });
  };

  export const deleteBorrowDetailById = async (id: string) => {
    return prisma.borrowDetail.delete({
      where: { id },
    });
  };
}