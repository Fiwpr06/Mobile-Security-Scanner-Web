import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  return (
    <div className="flex items-center justify-center space-x-2 mt-4">
      <button
        disabled={currentPage === 0}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
        className="p-2 rounded bg-bg-surface border border-border disabled:opacity-50 hover:bg-bg-elevated text-text-primary"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <span className="text-sm text-text-muted">
        Page {currentPage + 1} of {totalPages}
      </span>
      <button
        disabled={currentPage >= totalPages - 1}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
        className="p-2 rounded bg-bg-surface border border-border disabled:opacity-50 hover:bg-bg-elevated text-text-primary"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};
