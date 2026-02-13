import prisma from "../../../providers/database/database.provider";

export namespace CategoryRepository {
  export const findCategories = async () => {
    return prisma.category.findMany({
      include: { books: true },
    });
  };

  export const findCategoryById = async (id: string) => {
    return prisma.category.findUnique({
      where: { id },
      include: { books: true },
    });
  };

  export const createCategory = async (name: string) => {
    return prisma.category.create({
      data: { name },
    });
  };

  export const updateCategoryById = async (id: string, name: string) => {
    return prisma.category.update({
      where: { id },
      data: { name },
    });
  };

  export const deleteCategoryById = async (id: string) => {
    return prisma.category.delete({
      where: { id },
    });
  };
}