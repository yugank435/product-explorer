import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { FavoritesProvider } from './context/FavoritesContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Product Explorer Dashboard',
  description: 'Browse and filter products with favorites feature',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen`}>
        <FavoritesProvider>
          <header className="sticky top-0 z-50 bg-white dark:bg-gray-800 shadow-md">
            <div className="container mx-auto px-4 py-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-8">
                  <h1 className="text-2xl font-bold">
                    <span className="text-blue-600 dark:text-blue-400">Product</span>
                    <span className="text-gray-800 dark:text-white">Explorer</span>
                  </h1>
                </div>
              </div>
            </div>
          </header>
          <main className="container mx-auto px-4 py-8">
            {children}
          </main>
        </FavoritesProvider>
        <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
          <div className="container mx-auto px-4 py-6 text-center text-gray-500 dark:text-gray-400">
            <p>Product Explorer Dashboard • Built with Next.js, TypeScript & Tailwind CSS</p>
            <p className="text-sm mt-2">Data from Fake Store API</p>
          </div>
        </footer>
      </body>
    </html>
  );
}