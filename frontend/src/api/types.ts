export enum Role {
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER',
}

export enum BorrowStatus {
  PENDING = 'pending',
  BORROWED = 'borrowed',
  RETURNED = 'returned',
  OVERDUE = 'overdue',
  LOST = 'lost',
}

export interface User {
  id: string;
  username: string;
  firstname: string;
  lastname: string;
  role: Role;
}

export interface Login {
  username: string;
  password: string;
}

export interface CreateUser extends Omit<User, 'id'> {
  password: string;
}

export interface UpdateUser extends Partial<Omit<User, 'id'>> {
  password?: string;
}

export interface Category {
  id: string;
  name: string;
  books?: Book[];
}

export interface CreateCategory {
  name: string;
}

export interface UpdateCategory extends Partial<CreateCategory> {}

export interface Book {
  id: string;
  category_id?: string | null;
  isbn?: string | null;
  title: string;
  author?: string | null;
  publisher?: string | null;
  publisher_year?: number | null;
  total_copies: number;
  available_copies: number;
  category?: Category | null;
  borrow_details?: BorrowDetail[];
}

export interface CreateBook extends Omit<Book, 'id' | 'category' | 'borrow_details'> {}

export interface UpdateBook extends Partial<CreateBook> {}

export interface BorrowDetail {
  id: string;
  borrow_id: string | null;
  book_id: string | null;
  borrow?: Borrow | null;
  book?: Book | null;
}

export interface Borrow {
  id: string;
  user_id: string | null;
  due_date: string | null;
  borrow_date: string | null;
  return_date?: string | null;
  status: BorrowStatus;
  user?: User | null;
  borrow_details?: BorrowDetail[];
}

export interface CreateBorrow {
  user_id: string;
  due_date: string;
  book_ids: string[];
}

export interface UpdateBorrow extends Partial<Omit<Borrow, 'id' | 'user' | 'borrow_details'>> {}

export interface AuthResponse {
  token: string;
  user: User;
}
