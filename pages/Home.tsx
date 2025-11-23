import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';

const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="@container">
            <div className="@[480px]:p-4">
              <div 
                className="flex min-h-[520px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center p-8 text-center" 
                style={{backgroundImage: 'linear-gradient(rgba(43, 45, 66, 0.4) 0%, rgba(43, 45, 66, 0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuC9ZEZ6BPA68gjz1o65fNwJg9E9pVAcNMwhJEPvYhpkFPflUN0nTRjBN5X-zHOpzgON_3poB8j_u9kaQRFMdQltXWy8BmNVFxpNiWcT7aIhzlwYVKrnXUNkxPKuMhX1NsjzuyTtr9pKgQyBkwNxRD9bNj8vclNB-ixCbKqYBJ5WXhF4gwqG92X4iw3k6GqBhTlu-2ZM2NdlL5NojuaXQFlDO7rTeFQ6rUr862Xx_jQf4WmxzVpGh2k_eBBX9ZWrjKY-tB2uwIg6Ekc")'}}
              >
                <div className="flex flex-col gap-4">
                  <h1 className="text-white text-4xl font-black leading-tight tracking-tighter @[480px]:text-6xl @[480px]:font-black @[480px]:leading-tight">
                    Discover Your Unique Style
                  </h1>
                  <p className="text-white/90 text-base font-normal leading-normal max-w-2xl mx-auto @[480px]:text-lg @[480px]:font-normal @[480px]:leading-normal">
                    Explore our new collection of modern and elegant fashion, crafted to make you stand out.
                  </p>
                </div>
                <Link to="/shop" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 @[480px]:h-14 @[480px]:px-8 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  <span className="truncate">Shop Now</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="w-full py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-secondary dark:text-white text-3xl font-bold leading-tight tracking-tight px-4 pb-6 text-center">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {['Accessories', 'Dresses', 'Tops', 'Shoes'].map((category, idx) => (
              <Link to="/shop" key={idx} className="group flex flex-col gap-3 rounded-lg border border-gray-200/80 dark:border-gray-700/50 bg-white dark:bg-secondary/20 p-6 items-center text-center hover:shadow-lg hover:border-primary/50 dark:hover:border-primary/50 transition-all transform hover:-translate-y-1 cursor-pointer">
                <div className="bg-primary/10 rounded-full p-4 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined !text-3xl">
                    {category === 'Accessories' ? 'diamond' : category === 'Dresses' ? 'woman' : category === 'Tops' ? 'apparel' : 'ice_skating'}
                  </span>
                </div>
                <h3 className="text-secondary dark:text-white text-lg font-bold leading-tight mt-2">{category}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="w-full py-12 md:py-20 bg-gray-50 dark:bg-background-dark">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-secondary dark:text-white text-3xl font-bold leading-tight tracking-tight px-4 pb-8 text-center">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group relative flex flex-col overflow-hidden rounded-lg bg-white dark:bg-secondary/20 shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="relative overflow-hidden">
                  <img 
                    className="h-80 w-full object-cover transition-transform duration-300 group-hover:scale-105" 
                    alt={product.name} 
                    src={product.image} 
                  />
                  {product.isNew && <span className="absolute top-3 left-3 bg-accent text-secondary text-xs font-bold px-3 py-1 rounded-full">NEW</span>}
                  {product.isBestSeller && <span className="absolute top-3 left-3 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full">BESTSELLER</span>}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-lg font-bold text-secondary dark:text-white">{product.name}</h3>
                  <p className="mt-1 text-base font-semibold text-primary">${product.price.toFixed(2)}</p>
                  <button className="mt-4 w-full bg-primary/90 text-white py-2.5 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;