import { CategoryRepository } from "../../repositories/category/category.repository";
import { CreateCategory, UpdateCategory } from "./category.schema";

export namespace CategoryService {
  export const getAllCategories = async () => {
    return CategoryRepository.findCategories();
  };

  export const getCategoryById = async (id: string) => {
    return CategoryRepository.findCategoryById(id);
  };

  export const createCategory = async (data: CreateCategory) => {
    return CategoryRepository.createCategory(data.name);
  };

  export const updateCategoryById = async (id: string, data: UpdateCategory) => {
    if (!data.name) throw new Error("Name is required for update");
    return CategoryRepository.updateCategoryById(id, data.name);
  };

  export const deleteCategoryById = async (id: string) => {
    return CategoryRepository.deleteCategoryById(id);
  };
}