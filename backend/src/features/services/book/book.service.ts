import { BookRepository } from "../../repositories/book/book.repository";
import { CreateBook, UpdateBook } from "./book.schema";

export namespace BookService {
  export const getAllBooks = async () => {
    return BookRepository.findBooks();
  };

  export const getBookById = async (id: string) => {
    return BookRepository.findBookById(id);
  };

  export const createBook = async (data: CreateBook) => {
    return BookRepository.createBook({
        ...data,
        publisher_year: data.publisher_year ? Number(data.publisher_year) : undefined,
        total_copies: Number(data.total_copies),
        available_copies: Number(data.available_copies)
    });
  };

  export const updateBookById = async (id: string, data: UpdateBook) => {
    return BookRepository.updateBookById(id, {
        ...data,
        publisher_year: data.publisher_year ? Number(data.publisher_year) : undefined,
        total_copies: data.total_copies !== undefined ? Number(data.total_copies) : undefined,
        available_copies: data.available_copies !== undefined ? Number(data.available_copies) : undefined
    });
  };

  export const deleteBookById = async (id: string) => {
    return BookRepository.deleteBookById(id);
  };
}