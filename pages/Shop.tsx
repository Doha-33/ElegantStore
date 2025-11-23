import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useShop } from '../context/ShopContext';

const Shop: React.FC = () => {
  const { addToCart } = useShop();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number>(1000);
  const [sortBy, setSortBy] = useState<string>('Newest Arrivals');

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
    const matchesPrice = product.price <= priceRange;
    return matchesCategory && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === 'Price: Low to High') return a.price - b.price;
    if (sortBy === 'Price: High to Low') return b.price - a.price;
    return 0; // Default or Newest (using original order which is effectively ID/Newest in this mock)
  });

  return (
    <div className="container mx-auto flex flex-1 flex-col px-4 py-8 sm:px-6 lg:flex-row lg:gap-8 lg:px-8">
      {/* Sidebar */}
      <aside className="w-full flex-shrink-0 lg:w-64 xl:w-72">
        <div className="sticky top-24 rounded-lg bg-white dark:bg-secondary/20 p-4 shadow-sm lg:p-6 border border-border-light dark:border-border-dark">
          <div className="flex flex-col justify-between">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-secondary dark:text-white">Filters</h2>
                <button onClick={() => {setSelectedCategories([]); setPriceRange(1000);}} className="text-sm font-medium text-primary hover:underline">Clear All</button>
              </div>
              
              <details className="flex flex-col border-t border-border-light py-2 group dark:border-border-dark" open>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-2">
                  <p className="text-sm font-semibold text-secondary dark:text-white">Category</p>
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180 text-secondary dark:text-white">expand_more</span>
                </summary>
                <div className="flex flex-col gap-2 pt-2">
                  {['Dresses', 'Tops', 'Shoes', 'Accessories', 'Homeware'].map((item) => (
                    <label key={item} className="flex items-center gap-x-3 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedCategories.includes(item)}
                        onChange={() => toggleCategory(item)}
                        className="h-4 w-4 rounded border-border-light text-primary focus:ring-primary bg-white dark:bg-background-dark dark:border-border-dark" 
                      />
                      <span className="text-sm text-secondary dark:text-white">{item}</span>
                    </label>
                  ))}
                </div>
              </details>

              <details className="flex flex-col border-t border-border-light py-2 group dark:border-border-dark" open>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-2">
                  <p className="text-sm font-semibold text-secondary dark:text-white">Price Range: ${priceRange}</p>
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180 text-secondary dark:text-white">expand_more</span>
                </summary>
                <div className="pt-4">
                  <input 
                    type="range" 
                    min="0" 
                    max="1000" 
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full h-1 bg-border-light dark:bg-border-dark rounded-lg appearance-none cursor-pointer accent-secondary" 
                  />
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
                    <span>$0</span>
                    <span>$1000</span>
                  </div>
                </div>
              </details>
            </div>
          </div>
        </div>
      </aside>

      {/* Product Grid */}
      <div className="flex-1">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <nav aria-label="Breadcrumb" className="text-sm text-gray-500 dark:text-gray-400">
              <ol className="inline-flex list-none p-0">
                <li className="flex items-center">
                  <Link to="/" className="hover:text-primary">Home</Link>
                  <span className="material-symbols-outlined mx-2 text-base">chevron_right</span>
                </li>
                <li className="flex items-center">
                  <span className="font-medium">Shop</span>
                </li>
              </ol>
            </nav>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm font-medium text-secondary dark:text-white">Sort by:</label>
              <select 
                id="sort" 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border-border-light bg-white dark:border-border-dark dark:bg-secondary/20 text-sm focus:border-primary focus:ring-primary text-secondary dark:text-white"
              >
                <option>Newest Arrivals</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-500">No products found matching your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group relative flex flex-col overflow-hidden rounded-lg bg-white dark:bg-secondary/20 shadow-sm transition-shadow duration-300 hover:shadow-xl border border-border-light dark:border-border-dark">
                  {product.isOnSale && <div className="absolute top-3 right-3 z-10 rounded-full bg-accent px-3 py-1 text-xs font-bold text-secondary">SALE</div>}
                  <Link to={`/product/${product.id}`} className="block overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="h-80 w-full object-cover transition-transform duration-300 group-hover:scale-105" 
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-base font-semibold text-secondary dark:text-white">{product.name}</h3>
                    <p className="mt-1 text-lg font-bold text-secondary dark:text-white">
                      ${product.price.toFixed(2)}
                      {product.originalPrice && <span className="ml-2 text-sm text-gray-500 line-through dark:text-gray-400">${product.originalPrice.toFixed(2)}</span>}
                    </p>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <button 
                      onClick={() => addToCart(product)}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-secondary py-2.5 text-sm font-bold text-white hover:bg-secondary/90 dark:bg-primary dark:hover:bg-primary/90"
                    >
                      <span className="material-symbols-outlined text-base">add_shopping_cart</span>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination - Visual Only for Demo */}
          <nav aria-label="Pagination" className="flex items-center justify-center pt-8">
            <button disabled className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 hover:bg-primary/10 dark:hover:bg-primary/20 disabled:opacity-50">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="mx-1 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white" aria-current="page">1</button>
            <button className="mx-1 inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 hover:bg-primary/10 dark:hover:bg-primary/20">2</button>
            <button className="mx-1 inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 hover:bg-primary/10 dark:hover:bg-primary/20">3</button>
            <button className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 hover:bg-primary/10 dark:hover:bg-primary/20">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Shop;