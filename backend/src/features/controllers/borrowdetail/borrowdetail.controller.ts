import { Elysia, t } from "elysia";
import { BorrowDetailService } from "../../services/borrowdetail/borrowdetail.service";
import { BorrowDetailSchema, CreateBorrowDetailSchema } from "../../services/borrowdetail/borrowdetail.shema";
import { authMiddleware } from "../../../shared/middlewares/auth.middleware";

export const BorrowDetailController = new Elysia()
  .use(authMiddleware)
  .get(
    "/borrow-details",
    async () => {
      try {
        return await BorrowDetailService.getAllBorrowDetails();
      } catch (error) {
        throw error;
      }
    },
    {
      isAuth: true,
      response: { 200: t.Array(t.Any()) },
      summary: "get all borrow details",
      tags: ["BorrowDetails"],
    }
  )
  .post(
    "/borrow-details",
    async ({ body, set }) => {
      try {
        return await BorrowDetailService.createBorrowDetail(body);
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
      body: CreateBorrowDetailSchema,
      response: {
        201: t.Any(),
        400: t.Object({ message: t.String() })
      },
      summary: "create borrow detail",
      tags: ["BorrowDetails"],
    }
  )
  .delete(
    "/borrow-details/:id",
    async ({ params: { id } }) => {
      try {
        return await BorrowDetailService.deleteBorrowDetailById(id);
      } catch (error) {
        throw error;
      }
    },
    {
      isAuth: true,
      hasRole: ["ADMIN"],
      params: t.Object({ id: t.String() }),
      response: { 200: t.Any() },
      summary: "delete borrow detail by id",
      tags: ["BorrowDetails"],
    }
  );