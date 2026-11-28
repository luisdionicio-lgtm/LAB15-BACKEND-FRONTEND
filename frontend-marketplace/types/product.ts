export interface Category {
  id: number;
  nombre: string;
}
export interface Product {
  CategoryId: number | null;
  ImageUrl: string | null;
  category?: Category | null;
  id: number;
  nombre: string;
  precio: number;
  descripcion: string | null;
  createdAt: string;
  updatedAt: string;
}
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
