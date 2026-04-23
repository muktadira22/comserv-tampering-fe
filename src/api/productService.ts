import axios from 'axios';

const API_URL = 'http://localhost:8080/product';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  image?: string;
  brand?: string;
  sku?: string;
}

export interface ProductResponse {
  data: Product[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export const fetchProducts = async (page: number = 1, limit: number = 10): Promise<ProductResponse> => {
  const response = await axios.get(API_URL, {
    params: {
      page,
      limit,
    },
  });
  return response.data;
};
