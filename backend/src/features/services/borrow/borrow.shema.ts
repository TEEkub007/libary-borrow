import { t } from "elysia";

export const BorrowStatusSchema = t.UnionEnum(["pending", "borrowed", "returned", "overdue", "lost"]);

export const BorrowSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  user_id: t.Optional(t.Nullable(t.String({ format: 'uuid' }))),
  due_date: t.Optional(t.Nullable(t.String())),
  borrow_date: t.Optional(t.Nullable(t.String())),
  return_date: t.Optional(t.Nullable(t.String())),
  status: t.Optional(BorrowStatusSchema),
});

export const CreateBorrowSchema = t.Object({
  user_id: t.String({ format: 'uuid' }),
  due_date: t.String(),
  book_ids: t.Array(t.String({ format: 'uuid' })),
});

export const UpdateBorrowSchema = t.Partial(t.Omit(BorrowSchema, ["id"]));

export type Borrow = typeof BorrowSchema.static;
export type CreateBorrow = typeof CreateBorrowSchema.static;
export type UpdateBorrow = typeof UpdateBorrowSchema.static;
