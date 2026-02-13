import { t } from "elysia";

export const CategorySchema = t.Object({
  id: t.String({ format: 'uuid' }),
  name: t.String(),
});

export const CreateCategorySchema = t.Object({
  name: t.String(),
});

export const UpdateCategorySchema = t.Partial(CreateCategorySchema);

export type Category = typeof CategorySchema.static;
export type CreateCategory = typeof CreateCategorySchema.static;
export type UpdateCategory = typeof UpdateCategorySchema.static;