import { t } from "elysia";

export const UserSchema = t.Object({
    id: t.String(),
    username: t.String(),
    password: t.String(),
    firstname: t.Optional(t.Nullable(t.String())),
    lastname: t.Optional(t.Nullable(t.String())),
    role: t.UnionEnum(["MEMBER", "ADMIN"]),
})

export const CreateUserSchema = t.Object({
    username: t.String(),
    password: t.String(),
    firstname: t.Optional(t.Nullable(t.String())),
    lastname: t.Optional(t.Nullable(t.String())),
    role: t.UnionEnum(["MEMBER", "ADMIN"]),
})

export const UpdateUserBodySchema = t.Partial(t.Omit(UserSchema, ["id"]));

export type User = typeof UserSchema.static;
export type CreateUser = typeof CreateUserSchema.static;
export type UpdateUser = typeof UpdateUserBodySchema.static;
