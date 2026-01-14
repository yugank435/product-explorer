import { Product } from '@/app/types/product';

const FAVORITES_KEY = 'product-favorites';

export function toggleFavorite(productId: number): void {
  const favorites = getFavorites();
  const index = favorites.indexOf(productId);
  
  if (index === -1) {
    favorites.push(productId);
  } else {
    favorites.splice(index, 1);
  }
  
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function isFavorite(productId: number): boolean {
  const favorites = getFavorites();
  return favorites.includes(productId);
}

export function getFavorites(): number[] {
  if (typeof window === 'undefined') return [];
  
  const favorites = localStorage.getItem(FAVORITES_KEY);
  return favorites ? JSON.parse(favorites) : [];
}

export function getFavoriteProducts(products: Product[]): Product[] {
  const favorites = getFavorites();
  return products.filter(product => favorites.includes(product.id));
}