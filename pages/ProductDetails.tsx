import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useShop } from '../context/ShopContext';

const ProductDetails: React.FC = () => {
  const { id } = useParams();
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const product = PRODUCTS.find(p => p.id === Number(id)) || PRODUCTS[0];
  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  
  const isWishlisted = wishlist.includes(product.id);
  const displayImage = activeImage || product.image;

  const handleQuantityChange = (delta: number) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  return (
    <div className="px-4 md:px-8 py-8">
      <div className="max-w-screen-xl mx-auto">
        {/* Breadcrumbs */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Link to="/" className="text-text-light dark:text-gray-400 text-sm font-medium leading-normal hover:text-primary transition-colors">Home</Link>
          <span className="text-text-light dark:text-gray-400 text-sm font-medium leading-normal">/</span>
          <Link to="/shop" className="text-text-light dark:text-gray-400 text-sm font-medium leading-normal hover:text-primary transition-colors">{product.category}</Link>
          <span className="text-text-light dark:text-gray-400 text-sm font-medium leading-normal">/</span>
          <span className="text-secondary dark:text-white text-sm font-medium leading-normal">{product.name}</span>
        </div>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Images */}
          <div className="flex flex-col gap-4">
            <div className="w-full grow aspect-square rounded-xl overflow-hidden shadow-sm">
              <div className="w-full h-full bg-center bg-no-repeat bg-cover" style={{backgroundImage: `url("${displayImage}")`}}></div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              <div 
                className={`w-full bg-center bg-no-repeat bg-cover aspect-square rounded-lg cursor-pointer shadow-inner ${displayImage === product.image ? 'border-2 border-primary' : ''}`}
                style={{backgroundImage: `url("${product.image}")`}}
                onClick={() => setActiveImage(product.image)}
              ></div>
              {/* Dummy Alt Images using filter for demo */}
              <div 
                className="w-full bg-center bg-no-repeat bg-cover aspect-square rounded-lg cursor-pointer opacity-70 hover:opacity-100 transition-opacity" 
                style={{backgroundImage: `url("${product.image}")`, filter: 'hue-rotate(90deg)'}}
                onClick={() => setActiveImage(null)} // Just reset for demo or could handle different image sources
              ></div>
              <div 
                className="w-full bg-center bg-no-repeat bg-cover aspect-square rounded-lg cursor-pointer opacity-70 hover:opacity-100 transition-opacity" 
                style={{backgroundImage: `url("${product.image}")`, filter: 'hue-rotate(180deg)'}}
              ></div>
              <div 
                className="w-full bg-center bg-no-repeat bg-cover aspect-square rounded-lg cursor-pointer opacity-70 hover:opacity-100 transition-opacity" 
                style={{backgroundImage: `url("${product.image}")`, filter: 'hue-rotate(270deg)'}}
              ></div>
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col gap-6">
            <h1 className="text-secondary dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">{product.name}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center text-primary">
                {[...Array(4)].map((_, i) => <span key={i} className="material-symbols-outlined text-lg">star</span>)}
                <span className="material-symbols-outlined text-lg text-gray-300 dark:text-gray-600">star</span>
              </div>
              <a href="#reviews" className="text-sm font-medium text-text-light dark:text-gray-400 hover:underline">({product.reviews || 121} Reviews)</a>
            </div>
            <p className="text-text-light dark:text-gray-300 text-base leading-relaxed">
              A masterpiece of modern design, this item adds a touch of sophisticated charm to any look. Premium materials and attention to detail make it a perfect choice.
            </p>
            <h2 className="text-secondary dark:text-white text-4xl font-bold leading-tight tracking-[-0.015em]">${product.price.toFixed(2)}</h2>
            <div className="w-full h-px bg-gray-200 dark:bg-gray-700"></div>
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="quantity" className="text-sm font-bold text-secondary dark:text-gray-200">Quantity</label>
                <div className="flex items-center rounded-lg border border-gray-200 dark:border-gray-700">
                  <button onClick={() => handleQuantityChange(-1)} className="px-3 py-2 text-secondary dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-l-md transition-colors">-</button>
                  <input id="quantity" type="text" value={quantity} className="w-12 text-center border-x border-gray-200 dark:border-gray-700 bg-transparent focus:ring-0 focus:border-gray-200 dark:focus:border-gray-700" readOnly />
                  <button onClick={() => handleQuantityChange(1)} className="px-3 py-2 text-secondary dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-r-md transition-colors">+</button>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
              <button 
                onClick={() => addToCart(product, quantity)}
                className="w-full sm:w-auto flex-grow flex items-center justify-center gap-2 h-12 px-8 bg-primary text-white font-bold rounded-lg shadow-md hover:bg-primary/90 transition-all duration-300"
              >
                <span className="material-symbols-outlined">add_shopping_cart</span>
                Add to Cart
              </button>
              <button 
                onClick={() => toggleWishlist(product.id)}
                className={`flex items-center justify-center h-12 w-12 border border-gray-200 dark:border-gray-700 rounded-lg transition-colors ${isWishlisted ? 'bg-red-50 dark:bg-red-900/20 text-red-500 border-red-200 dark:border-red-900' : 'bg-gray-100 dark:bg-gray-800 text-secondary dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700'}`}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
              </button>
            </div>
          </div>
        </div>

        {/* Detailed Description Section */}
        <div className="mt-16">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex gap-6 -mb-px">
              <button className="py-4 px-1 border-b-2 border-primary text-secondary dark:text-white font-semibold">Full Description</button>
              <button className="py-4 px-1 border-b-2 border-transparent text-text-light dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600 hover:text-secondary dark:hover:text-white transition-colors">Specifications</button>
              <button className="py-4 px-1 border-b-2 border-transparent text-text-light dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600 hover:text-secondary dark:hover:text-white transition-colors">Shipping & Returns</button>
            </nav>
          </div>
          <div className="py-8">
            <div className="prose dark:prose-invert max-w-none text-text-light dark:text-gray-300">
              <p className="mb-4">Discover timeless elegance with our handcrafted product. Designed for the discerning eye, this piece embodies minimalist beauty and functional art. The sleek silhouette and smooth finish create a statement of understated luxury that complements any style.</p>
              <p className="mb-4">Each item is meticulously crafted from high-quality materials, ensuring durability and a delicate, premium feel. It's the perfect addition to your collection or as a striking gift.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Material: Premium sustainable sources</li>
                <li>Finish: Matte exterior, smooth interior</li>
                <li>Care: Handle with care, clean with soft cloth</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-secondary dark:text-white mb-8 text-center">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <div key={p.id} className="group flex flex-col gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100 dark:border-gray-700">
                <div className="relative overflow-hidden rounded-lg">
                  <Link to={`/product/${p.id}`}>
                    <div className="w-full bg-center bg-no-repeat bg-cover aspect-square" style={{backgroundImage: `url("${p.image}")`}}></div>
                  </Link>
                  <button 
                    onClick={() => toggleWishlist(p.id)}
                    className="absolute top-2 right-2 h-8 w-8 flex items-center justify-center bg-white/70 dark:bg-gray-900/70 rounded-full text-secondary dark:text-white hover:bg-white dark:hover:bg-gray-900 transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: wishlist.includes(p.id) ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
                  </button>
                </div>
                <div className="flex flex-col gap-2 flex-grow">
                  <h3 className="font-bold text-secondary dark:text-white">{p.name}</h3>
                  <p className="text-sm text-text-light dark:text-gray-400">Premium quality item.</p>
                  <p className="font-bold text-secondary dark:text-white mt-auto">${p.price.toFixed(2)}</p>
                </div>
                <button 
                  onClick={() => addToCart(p)}
                  className="w-full h-10 bg-gray-100 dark:bg-gray-700 text-secondary dark:text-white font-bold rounded-lg group-hover:bg-primary group-hover:text-white transition-colors"
                >
                  Quick Add
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;