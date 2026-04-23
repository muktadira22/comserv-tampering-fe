import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '../../api/productService';
import { Typography } from '../atoms/Typography';
import { Spinner } from '../atoms/Spinner';
import { ProductList } from '../organisms/ProductList';
import { Pagination } from '../molecules/Pagination';

export const HomePage: React.FC = () => {
  const [page, setPage] = useState(1);
  const limit = 8;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['products', page, limit],
    queryFn: () => fetchProducts(page, limit),
  });

  const totalPages = data?.meta?.totalPages || 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-12 text-center">
        <Typography variant="h1" className="mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Premium Products
        </Typography>
        <Typography variant="body" className="max-w-2xl mx-auto">
          Explore our curated selection of high-quality products. Built with TanStack Query and Axios for a seamless shopping experience.
        </Typography>
      </header>

      {isLoading ? (
        <Spinner />
      ) : isError ? (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-md">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">
                Error loading products: {(error as Error).message}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <>
          <ProductList products={data?.data || []} />
          <Pagination 
            currentPage={page} 
            totalPages={totalPages} 
            onPageChange={(newPage) => {
              setPage(newPage);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }} 
          />
        </>
      )}
    </div>
  );
};
