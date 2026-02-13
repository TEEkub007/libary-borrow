import prisma from "../../../providers/database/database.provider";

export namespace UserRepository {
  export const findUsers = async () => {
    return prisma.user.findMany({
      include: { borrows: true },
    });
  };
  export const findUserById = async (id: string) => {
    return prisma.user.findUnique({
      where: { id },
      include: { borrows: true },
    });
  };

  export const createUser = async (
    username: string,
    password: string,
    firstname: string,
    lastname: string,
    role: "MEMBER" | "ADMIN",
  ) => {
    return prisma.user.create({
      data: {
        username,
        password,
        firstname,
        lastname,
        role,
      },
    });
  };

  export const updateUserById = async (
    id: string,
    username?: string,
    password?: string,
    firstname?: string,
    lastname?: string,
    role?: "MEMBER" | "ADMIN",
  ) => {
    return prisma.user.update({
      where: { id },
      data: {
        username,
        password,
        firstname,
        lastname,
        role,
      },
    });
  };

  export const findUserByUsername = async (username: string) => {
    return prisma.user.findUnique({
      where: { username },
      include: { borrows: true },
    });
  };

  export const deleteUserById = async (id: string) => {
    return prisma.user.delete({
      where: { id },
    });
  };
}