import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../constants';

const Wishlist: React.FC = () => {
  const { wishlist, toggleWishlist, addToCart } = useShop();
  const wishlistItems = PRODUCTS.filter(p => wishlist.includes(p.id));

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      {/* PageHeading */}
      <div className="mb-8 md:mb-10">
        <h1 className="text-secondary dark:text-white text-4xl md:text-5xl font-extrabold tracking-tight">My Wishlist</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">Your curated collection of favorite items.</p>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <span className="material-symbols-outlined text-6xl text-gray-300 dark:text-gray-600 mb-4">favorite_border</span>
          <h2 className="text-2xl font-bold text-secondary dark:text-white mb-2">Your wishlist is empty</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8">Save items you love to your wishlist.</p>
          <Link to="/shop" className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-opacity-90 transition-colors">
            Explore Products
          </Link>
        </div>
      ) : (
        /* Product Grid */
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wishlistItems.map((product) => (
            <div key={product.id} className="flex flex-col group overflow-hidden rounded-lg bg-white dark:bg-gray-800 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-200 dark:border-gray-700">
              <div className="relative">
                <Link to={`/product/${product.id}`}>
                  <div 
                    className="w-full bg-center bg-no-repeat aspect-[4/5] bg-cover transition-transform duration-300 group-hover:scale-105" 
                    style={{backgroundImage: `url("${product.image}")`}}
                  ></div>
                </Link>
                <button 
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-white/70 dark:bg-black/50 backdrop-blur-sm text-gray-500 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-secondary dark:text-white text-base font-bold leading-normal">{product.name}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-normal mt-1">${product.price.toFixed(2)}</p>
                <button 
                  onClick={() => { addToCart(product); toggleWishlist(product.id); }}
                  className="w-full mt-4 flex items-center justify-center rounded-full h-11 px-6 bg-primary text-white text-sm font-bold hover:bg-opacity-90 transition-opacity"
                >
                  Move to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;