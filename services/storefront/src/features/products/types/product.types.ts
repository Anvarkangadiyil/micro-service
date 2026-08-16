export interface Product {
  _id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  category?: string;
  stock?: number;
  rating?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductsApiResponse {
  success: boolean;
  message?: string;
  status?: number;
  count?: number;
  data: Product[];
}

export interface SingleProductApiResponse {
  success: boolean;
  message?: string;
  status?: number;
  data: Product;
}
