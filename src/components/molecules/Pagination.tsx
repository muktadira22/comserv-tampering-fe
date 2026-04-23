import React from 'react';
import { Button } from '../atoms/Button';
import { Typography } from '../atoms/Typography';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ 
  currentPage, 
  totalPages, 
  onPageChange 
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 px-2">
      <Typography variant="small" className="order-2 sm:order-1">
        Page <span className="font-bold text-gray-900">{currentPage}</span> of <span className="font-bold text-gray-900">{totalPages || 1}</span>
      </Typography>
      
      <div className="flex items-center gap-2 order-1 sm:order-2">
        <Button 
          variant="outline" 
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="!py-1.5 !px-3"
        >
          Previous
        </Button>
        
        <div className="flex items-center gap-1">
           {/* Simple page numbers could be added here if needed */}
           <div className="h-8 w-8 flex items-center justify-center bg-indigo-600 text-white rounded-md font-bold text-sm">
             {currentPage}
           </div>
        </div>

        <Button 
          variant="outline" 
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className="!py-1.5 !px-3"
        >
          Next
        </Button>
      </div>
    </div>
  );
};
