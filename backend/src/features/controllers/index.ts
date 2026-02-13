import Elysia from "elysia";
import { UserController } from "./user/user.controller";
import { loggerMiddleware } from "../../shared/middlewares/logger.middleware";
import { AuthController } from "./auth/auth.controller";
import { CategoryController } from "./category/category.controller";
import { BookController } from "./book/book.controller";
import { BorrowController } from "./borrow/borrow.controller";
import { BorrowDetailController } from "./borrowdetail/borrowdetail.controller";

export const controllers = new Elysia({ prefix: "/api/v1" })
    .use(loggerMiddleware)
    .use(AuthController)
    .use(UserController)
    .use(CategoryController)
    .use(BookController)
    .use(BorrowController)
    .use(BorrowDetailController)