import { Elysia, t } from "elysia";
import { BorrowService } from "../../services/borrow/borrow.service";
import { CreateBorrowSchema, UpdateBorrowSchema } from "../../services/borrow/borrow.shema";
import { authMiddleware } from "../../../shared/middlewares/auth.middleware";

export const BorrowController = new Elysia()
  .use(authMiddleware)
  .get(
    "/borrows",
    async () => {
      try {
        return await BorrowService.getAllBorrows();
      } catch (error) {
        throw error;
      }
    },
    {
      isAuth: true,
      response: { 200: t.Array(t.Any()) },
      summary: "get all borrows",
      tags: ["Borrows"],
    }
  )
  .get(
    "/borrows/:id",
    async ({ params: { id } }) => {
      try {
        return await BorrowService.getBorrowById(id);
      } catch (error) {
        throw error;
      }
    },
    {
      isAuth: true,
      params: t.Object({ id: t.String() }),
      response: { 200: t.Any() },
      summary: "get borrow by id",
      tags: ["Borrows"],
    }
  )
  .post(
    "/borrows",
    async ({ body, set }) => {
      try {
        return await BorrowService.createBorrow(body);
      } catch (error: any) {
        set.status = 400;
        return {
          message: error.message,
        };
      }
    },
    {
      isAuth: true,
      body: CreateBorrowSchema,
      response: {
        201: t.Any(),
        400: t.Object({ message: t.String() })
      },
      summary: "create borrow",
      tags: ["Borrows"],
    }
  )
  .put(
    "/borrows/:id",
    async ({ params: { id }, body, set }) => {
      try {
        return await BorrowService.updateBorrowById(id, body);
      } catch (error: any) {
        set.status = 400;
        return {
          message: error.message,
        };
      }
    },
    {
      isAuth: true,
      params: t.Object({ id: t.String() }),
      body: UpdateBorrowSchema,
      response: {
        200: t.Any(),
        400: t.Object({ message: t.String() })
      },
      summary: "update borrow by id",
      tags: ["Borrows"],
    }
  )
  .delete(
    "/borrows/:id",
    async ({ params: { id } }) => {
      try {
        return await BorrowService.deleteBorrowById(id);
      } catch (error) {
        throw error;
      }
    },
    {
      isAuth: true,
      hasRole: ["ADMIN"],
      params: t.Object({ id: t.String() }),
      response: { 200: t.Any() },
      summary: "delete borrow by id",
      tags: ["Borrows"],
    }
  );