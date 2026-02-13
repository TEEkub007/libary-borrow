import { BorrowDetailRepository } from "../../repositories/borrowdetail/borrowdetail.repository";
import { CreateBorrowDetail } from "./borrowdetail.shema";

export namespace BorrowDetailService {
  export const getAllBorrowDetails = async () => {
    return BorrowDetailRepository.findBorrowDetails();
  };

  export const createBorrowDetail = async (data: CreateBorrowDetail) => {
    return BorrowDetailRepository.createBorrowDetail(data);
  };

  export const deleteBorrowDetailById = async (id: string) => {
    return BorrowDetailRepository.deleteBorrowDetailById(id);
  };
}