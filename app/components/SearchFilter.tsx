'use client';

import React from 'react';
import { Search } from 'lucide-react';

interface SearchFilterProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SearchFilter: React.FC<SearchFilterProps> = ({
  value,
  onChange,
  placeholder = 'Search products...',
}) => {
  return (
    <div
      className="
        flex items-center gap-2
        w-full h-12 px-3
        border border-gray-300 dark:border-gray-600
        rounded-lg
        bg-white dark:bg-gray-800
        focus-within:ring-2 focus-within:ring-blue-500
        focus-within:border-blue-500
      "
    >
      {/* Icon */}
      <Search className="h-5 w-5 text-gray-400 shrink-0" />

      {/* Input */}
      <input
        type="text"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          onChange(e.target.value)
        }
        placeholder={placeholder}
        aria-label="Search products"
        className="
          flex-1
          bg-transparent
          text-sm text-gray-900 dark:text-white
          placeholder-gray-400 dark:placeholder-gray-500
          outline-none
        "
      />
    </div>
  );
};

export default SearchFilter;
