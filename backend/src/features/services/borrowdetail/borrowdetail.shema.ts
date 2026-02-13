import { t } from "elysia";

export const BorrowDetailSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  borrow_id: t.Optional(t.Nullable(t.String({ format: 'uuid' }))),
  book_id: t.Optional(t.Nullable(t.String({ format: 'uuid' }))),
});

export const CreateBorrowDetailSchema = t.Omit(BorrowDetailSchema, ["id"]);

export type BorrowDetail = typeof BorrowDetailSchema.static;
export type CreateBorrowDetail = typeof CreateBorrowDetailSchema.static;
