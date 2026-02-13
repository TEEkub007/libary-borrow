import { t } from "elysia";

export const BookSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  category_id: t.Optional(t.Nullable(t.String({ format: 'uuid' }))),
  isbn: t.Optional(t.Nullable(t.String())),
  title: t.String(),
  author: t.Optional(t.Nullable(t.String())),
  publisher: t.Optional(t.Nullable(t.String())),
  publisher_year: t.Optional(t.Nullable(t.Numeric())),
  total_copies: t.Numeric({ default: 0 }),
  available_copies: t.Numeric({ default: 0 }),
});

export const CreateBookSchema = t.Omit(BookSchema, ["id"]);

export const UpdateBookSchema = t.Partial(CreateBookSchema);

export type Book = typeof BookSchema.static;
export type CreateBook = typeof CreateBookSchema.static;
export type UpdateBook = typeof UpdateBookSchema.static;
