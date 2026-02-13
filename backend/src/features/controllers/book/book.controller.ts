import { Elysia, t } from "elysia";
import { BookService } from "../../services/book/book.service";
import { BookSchema, CreateBookSchema, UpdateBookSchema } from "../../services/book/book.schema";
import { authMiddleware } from "../../../shared/middlewares/auth.middleware";

export const BookController = new Elysia()
  .use(authMiddleware)
  .get(
    "/books",
    async () => {
      try {
        return await BookService.getAllBooks();
      } catch (error) {
        throw error;
      }
    },
    {
      isAuth: true,
      response: { 200: t.Array(BookSchema) },
      summary: "get all books",
      tags: ["Books"],
    }
  )
  .get(
    "/books/:id",
    async ({ params: { id } }) => {
      try {
        return await BookService.getBookById(id);
      } catch (error) {
        throw error;
      }
    },
    {
      isAuth: true,
      params: t.Object({ id: t.String() }),
      response: { 200: BookSchema },
      summary: "get book by id",
      tags: ["Books"],
    }
  )
  .post(
    "/books",
    async ({ body, set }) => {
      try {
        return await BookService.createBook(body);
      } catch (error: any) {
        set.status = 400;
        return {
          message: error.message,
        };
      }
    },
    {
      isAuth: true,
      hasRole: ["ADMIN"],
      body: CreateBookSchema,
      response: {
        201: BookSchema,
        400: t.Object({ message: t.String() })
      },
      summary: "create book",
      tags: ["Books"],
    }
  )
  .put(
    "/books/:id",
    async ({ params: { id }, body, set }) => {
      try {
        return await BookService.updateBookById(id, body);
      } catch (error: any) {
        set.status = 400;
        return {
          message: error.message,
        };
      }
    },
    {
      isAuth: true,
      hasRole: ["ADMIN"],
      params: t.Object({ id: t.String() }),
      body: UpdateBookSchema,
      response: {
        200: BookSchema,
        400: t.Object({ message: t.String() })
      },
      summary: "update book by id",
      tags: ["Books"],
    }
  )
  .delete(
    "/books/:id",
    async ({ params: { id } }) => {
      try {
        return await BookService.deleteBookById(id);
      } catch (error) {
        throw error;
      }
    },
    {
      isAuth: true,
      hasRole: ["ADMIN"],
      params: t.Object({ id: t.String() }),
      response: { 200: BookSchema },
      summary: "delete book by id",
      tags: ["Books"],
    }
  );