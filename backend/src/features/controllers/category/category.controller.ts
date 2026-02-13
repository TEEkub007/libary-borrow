import { Elysia, t } from "elysia";
import { CategoryService } from "../../services/category/category.service";
import { CategorySchema, CreateCategorySchema, UpdateCategorySchema } from "../../services/category/category.schema";
import { authMiddleware } from "../../../shared/middlewares/auth.middleware";

export const CategoryController = new Elysia()
  .use(authMiddleware)
  .get(
    "/categories",
    async () => {
      try {
        return await CategoryService.getAllCategories();
      } catch (error) {
        throw error;
      }
    },
    {
      isAuth: true,
      response: { 200: t.Array(CategorySchema) },
      summary: "get all categories",
      tags: ["Categories"],
    }
  )
  .get(
    "/categories/:id",
    async ({ params: { id } }) => {
      try {
        return await CategoryService.getCategoryById(id);
      } catch (error) {
        throw error;
      }
    },
    {
      isAuth: true,
      params: t.Object({ id: t.String() }),
      response: { 200: CategorySchema },
      summary: "get category by id",
      tags: ["Categories"],
    }
  )
  .post(
    "/categories",
    async ({ body, set }) => {
      try {
        return await CategoryService.createCategory(body);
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
      body: CreateCategorySchema,
      response: {
        201: CategorySchema,
        400: t.Object({ message: t.String() })
      },
      summary: "create category",
      tags: ["Categories"],
    }
  )
  .put(
    "/categories/:id",
    async ({ params: { id }, body, set }) => {
      try {
        return await CategoryService.updateCategoryById(id, body);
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
      body: UpdateCategorySchema,
      response: {
        200: CategorySchema,
        400: t.Object({ message: t.String() })
      },
      summary: "update category by id",
      tags: ["Categories"],
    }
  )
  .delete(
    "/categories/:id",
    async ({ params: { id } }) => {
      try {
        return await CategoryService.deleteCategoryById(id);
      } catch (error) {
        throw error;
      }
    },
    {
      isAuth: true,
      hasRole: ["ADMIN"],
      params: t.Object({ id: t.String() }),
      response: { 200: CategorySchema },
      summary: "delete category by id",
      tags: ["Categories"],
    }
  );