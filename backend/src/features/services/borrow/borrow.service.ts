import { BorrowRepository } from "../../repositories/borrow/borrow.repository";
import { BorrowDetailRepository } from "../../repositories/borrowdetail/borrowdetail.repository";
import { BookRepository } from "../../repositories/book/book.repository";
import { CreateBorrow, UpdateBorrow } from "./borrow.shema"
import { BorrowStatus } from "../../../providers/database/generated/enums";

export namespace BorrowService {
  export const getAllBorrows = async () => {
    return BorrowRepository.findBorrows();
  };

  export const getBorrowById = async (id: string) => {
    return BorrowRepository.findBorrowById(id);
  };

  export const createBorrow = async (data: CreateBorrow) => {
    const borrow = await BorrowRepository.createBorrow({
      user_id: data.user_id,
      due_date: new Date(data.due_date),
      status: "borrowed" as BorrowStatus,
    });

    for (const bookId of data.book_ids) {
      await BorrowDetailRepository.createBorrowDetail({
        borrow_id: borrow.id,
        book_id: bookId,
      });

      // Update book availability
      const book = await BookRepository.findBookById(bookId);
      if (book) {
        await BookRepository.updateBookById(bookId, {
          available_copies: book.available_copies - 1,
        });
      }
    }

    return BorrowRepository.findBorrowById(borrow.id);
  };

  export const updateBorrowById = async (id: string, data: UpdateBorrow) => {
    const updatedData: any = { ...data };
    if (data.due_date) updatedData.due_date = new Date(data.due_date);
    if (data.borrow_date) updatedData.borrow_date = new Date(data.borrow_date);
    if (data.return_date) updatedData.return_date = new Date(data.return_date);

    const borrow = await BorrowRepository.updateBorrowById(id, updatedData);

    // If status changed to returned, increase book availability
    if (data.status === "returned") {
        const fullBorrow = await BorrowRepository.findBorrowById(id);
        if (fullBorrow) {
            for (const detail of fullBorrow.borrow_details) {
                if (detail.book_id) {
                    const book = await BookRepository.findBookById(detail.book_id);
                    if (book) {
                        await BookRepository.updateBookById(detail.book_id, {
                            available_copies: book.available_copies + 1
                        });
                    }
                }
            }
        }
    }

    return borrow;
  };

  export const deleteBorrowById = async (id: string) => {
    return BorrowRepository.deleteBorrowById(id);
  };
}