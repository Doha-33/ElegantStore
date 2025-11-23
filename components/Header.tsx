import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const Header: React.FC = () => {
  const { cartCount } = useShop();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/50 dark:border-gray-700/50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-sm">
      <div className="flex items-center justify-between whitespace-nowrap px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-3">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-3 text-secondary dark:text-white">
            <span className="material-symbols-outlined text-primary text-3xl">local_mall</span>
            <h2 className="text-xl font-bold leading-tight tracking-[-0.015em]">Elegant Store</h2>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-secondary dark:text-white text-sm font-medium leading-normal hover:text-primary transition-colors">Home</Link>
            <Link to="/shop" className="text-secondary dark:text-white text-sm font-medium leading-normal hover:text-primary transition-colors">Shop</Link>
            <Link to="/about" className="text-secondary dark:text-white text-sm font-medium leading-normal hover:text-primary transition-colors">About</Link>
            <Link to="/contact" className="text-secondary dark:text-white text-sm font-medium leading-normal hover:text-primary transition-colors">Contact</Link>
          </nav>
        </div>
        <div className="flex flex-1 justify-end gap-3 sm:gap-4 items-center">
          <label className="hidden sm:flex flex-col min-w-40 !h-10 max-w-64">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
              <div className="text-text-light dark:text-text-dark flex border-none bg-gray-200/50 dark:bg-white/10 items-center justify-center pl-3 rounded-l-lg border-r-0">
                <span className="material-symbols-outlined !text-xl">search</span>
              </div>
              <input 
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-secondary dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-gray-200/50 dark:bg-white/10 h-full placeholder:text-text-light dark:placeholder:text-text-dark px-4 rounded-l-none border-l-0 pl-2 text-sm font-normal leading-normal" 
                placeholder="Search" 
              />
            </div>
          </label>
          <div className="flex gap-2">
            <Link to="/wishlist" className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 w-10 bg-gray-200/50 dark:bg-white/10 text-secondary dark:text-white hover:bg-gray-300/50 dark:hover:bg-white/20 transition-colors">
              <span className="material-symbols-outlined">favorite</span>
            </Link>
            <Link to="/signin" className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 w-10 bg-gray-200/50 dark:bg-white/10 text-secondary dark:text-white hover:bg-gray-300/50 dark:hover:bg-white/20 transition-colors">
              <span className="material-symbols-outlined">person</span>
            </Link>
            <Link to="/cart" className="relative flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 w-10 bg-gray-200/50 dark:bg-white/10 text-secondary dark:text-white hover:bg-gray-300/50 dark:hover:bg-white/20 transition-colors">
              <span className="material-symbols-outlined">shopping_bag</span>
              {cartCount > 0 && (
                <div className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">{cartCount}</div>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;