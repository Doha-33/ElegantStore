import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const Cart: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useShop();
  const navigate = useNavigate();

  const shipping = cartTotal > 100 ? 0 : 10;
  const taxes = cartTotal * 0.085;
  const total = cartTotal + shipping + taxes;

  return (
    <div className="container mx-auto px-6 py-8 md:py-12">
      {/* Breadcrumbs */}
      <div className="flex flex-wrap gap-2 mb-6 text-sm">
        <Link to="/" className="text-text-light dark:text-gray-400 hover:text-primary transition-colors">Home</Link>
        <span className="text-text-light dark:text-gray-400">/</span>
        <span className="text-secondary dark:text-white font-medium">Cart</span>
      </div>

      {/* Page Heading */}
      <div className="flex flex-wrap justify-between gap-3 mb-8 items-baseline">
        <h1 className="text-secondary dark:text-white text-4xl font-extrabold tracking-tight">Shopping Bag</h1>
        <Link to="/shop" className="text-sm font-medium text-primary hover:underline">Continue Shopping</Link>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-16">
          <span className="material-symbols-outlined text-6xl text-gray-300 dark:text-gray-600 mb-4">shopping_basket</span>
          <h2 className="text-2xl font-bold text-secondary dark:text-white mb-2">Your cart is empty</h2>
          <p className="text-text-light dark:text-gray-400 mb-8">Looks like you haven't added anything to your cart yet.</p>
          <Link to="/shop" className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-opacity-90 transition-colors">
            Start Shopping
          </Link>
        </div>
      ) : (
        /* Main Content Grid */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-12">
          {/* Left Column: Cart Items List */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-4 bg-white dark:bg-gray-800/50 p-4 rounded-lg shadow-sm border border-border-light dark:border-gray-700">
                  <img 
                    className="h-24 w-24 object-cover rounded" 
                    src={item.image}
                    alt={item.name}
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <Link to={`/product/${item.id}`} className="text-secondary dark:text-white text-base font-semibold leading-normal hover:text-primary transition-colors">
                            {item.name}
                          </Link>
                          <p className="text-text-light dark:text-gray-400 text-sm">Size: {item.size}, Color: {item.color}</p>
                        </div>
                        <p className="text-secondary dark:text-white font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <div className="flex items-center gap-2 text-secondary dark:text-white">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 cursor-pointer transition-colors"
                        >
                          -
                        </button>
                        <span className="w-4 text-center font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 cursor-pointer transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-text-light dark:text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <span className="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800/50 p-6 rounded-lg shadow-sm border border-border-light dark:border-gray-700 space-y-6">
              <h2 className="text-xl font-bold text-secondary dark:text-white border-b border-gray-200 dark:border-gray-700 pb-4">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-light dark:text-gray-400">Subtotal</span>
                  <span className="font-medium text-secondary dark:text-white">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-light dark:text-gray-400">Shipping</span>
                  <span className="font-medium text-secondary dark:text-white">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-light dark:text-gray-400">Taxes</span>
                  <span className="font-medium text-secondary dark:text-white">${taxes.toFixed(2)}</span>
                </div>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <div className="flex justify-between font-bold text-lg">
                  <span className="text-secondary dark:text-white">Total</span>
                  <span className="text-secondary dark:text-white">${total.toFixed(2)}</span>
                </div>
              </div>
              <div className="space-y-4 pt-2">
                <div className="flex gap-2">
                  <input className="form-input w-full rounded-md border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:border-primary focus:ring-primary text-sm" placeholder="Enter promo code" type="text"/>
                  <button className="rounded-md bg-secondary text-white px-4 py-2 text-sm font-semibold hover:bg-opacity-90 transition-colors">Apply</button>
                </div>
                <button 
                  onClick={() => navigate('/checkout')}
                  className="block w-full text-center rounded-md bg-primary text-white py-3 text-base font-bold hover:bg-opacity-90 transition-transform hover:scale-[1.02]"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;