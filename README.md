# Product Explorer Dashboard

A modern, responsive product browsing application built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**. Features product listing, filtering, favorites management, and dark mode.

## ✨ Features

### ✅ Core Features (Required)
- **Product Listing Page** - Fetches from [Fake Store API](https://fakestoreapi.com/products)
- **Search & Filtering** - Real-time search by title/description + category filtering
- **Product Details Page** - Dynamic routing (`/products/[id]`) with full product information
- **Favorites System** - Mark/unmark products as favorites with localStorage persistence
- **Responsive Design** - Mobile-first, fully responsive on all devices (mobile, tablet, desktop)
- **Loading & Error States** - Skeleton loaders and meaningful error messages

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** (Strict mode, no `any` types)
- **Tailwind CSS** (Utility-first styling with dark mode)
- **Fake Store API** (Product data source)
- **React Context API** (State management for favorites)
- **Lucide React** (Icons)


### Prerequisites
- Node.js 18+ and npm/yarn/pnpm

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yugank435/product-explorer.git
cd product-explorer-dashboard
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Features in Detail

### 🔍 Search & Filtering
- **Real-time search** - Instantly filters products by title or description
- **Category filtering** - Filter by electronics, jewelry, clothing categories
- **Favorites filter** - Toggle to show only favorited products
- **Price sorting** - Sort products by price (ascending/descending)

### ❤️ Favorites System
- **Instant updates** - Favorites update in real-time across all components
- **Local persistence** - Favorites are saved to localStorage
- **Persistent across sessions** - Favorites remain after page refresh
- **Context-based** - Shared state using React Context API

### 📱 Responsive Design
- **Mobile-first approach** - Optimized for mobile devices
- **Responsive grid** - Adapts from 1 to 3 columns based on screen size
- **Touch-friendly** - Large touch targets for mobile users
- **Adaptive layouts** - Different layouts for mobile/tablet/desktop

## 🔧 Technical Implementation

### State Management
- **React Context** for global favorites state
- **React hooks** for local component state
- **localStorage** for persistent data
- **URL parameters** for product details routing

### Performance Optimizations
- **Next.js Image Optimization** - Optimized images with proper sizing
- **Client-side filtering** - Instant feedback without API calls
- **Component memoization** - Prevent unnecessary re-renders
- **Static data revalidation** - Hourly cache revalidation

### UX Considerations
- **Skeleton loaders** - Show during data fetching
- **Meaningful error states** - Clear error messages
- **Empty state handling** - Friendly messages when no results
- **Smooth transitions** - Hover effects and animations
- **Accessible controls** - ARIA labels and keyboard navigation

