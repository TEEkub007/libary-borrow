import prisma from "../../../providers/database/database.provider";
import { BorrowStatus } from "../../../providers/database/generated/enums";

export namespace BorrowRepository {
  export const findBorrows = async () => {
    return prisma.borrow.findMany({
      include: { 
        user: true,
        borrow_details: {
            include: { book: true }
        }
      },
    });
  };

  export const findBorrowById = async (id: string) => {
    return prisma.borrow.findUnique({
      where: { id },
      include: { 
        user: true,
        borrow_details: {
            include: { book: true }
        }
      },
    });
  };

  export const createBorrow = async (data: {
    user_id?: string;
    due_date?: Date;
    borrow_date?: Date;
    status?: BorrowStatus;
  }) => {
    return prisma.borrow.create({
      data,
    });
  };

  export const updateBorrowById = async (id: string, data: {
    user_id?: string;
    due_date?: Date;
    borrow_date?: Date;
    return_date?: Date;
    status?: BorrowStatus;
  }) => {
    return prisma.borrow.update({
      where: { id },
      data,
    });
  };

  export const deleteBorrowById = async (id: string) => {
    return prisma.borrow.delete({
      where: { id },
    });
  };
}