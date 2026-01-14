'use client';

import React from 'react';
import { useFavorites } from '@/app/context/FavoritesContext';

interface FavoriteButtonProps {
  productId: number;
  size?: 'sm' | 'md' | 'lg';
}

export default function FavoriteButton({ productId, size = 'md' }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isFav = isFavorite(productId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(productId);
  };

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  return (
    <button
      onClick={handleClick}
      className={`${sizeClasses[size]} bg-white dark:bg-gray-800 rounded-full shadow-md flex items-center justify-center hover:scale-105 transition-transform`}
      aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
    >
      {isFav ? (
        <span className="text-red-500 text-xl">❤️</span>
      ) : (
        <span className="text-gray-400 text-xl">🤍</span>
      )}
    </button>
  );
}