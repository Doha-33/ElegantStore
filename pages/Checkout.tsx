import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const Checkout: React.FC = () => {
  const { cart, cartTotal, clearCart } = useShop();
  const navigate = useNavigate();

  const shipping = cartTotal > 100 ? 0 : 10;
  const taxes = cartTotal * 0.085;
  const total = cartTotal + shipping + taxes;

  const handlePlaceOrder = () => {
    // Simulate API call
    setTimeout(() => {
      clearCart();
      alert("Order placed successfully! Thank you for shopping with us.");
      navigate('/');
    }, 1000);
  };

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4 text-secondary dark:text-white">Your cart is empty</h1>
        <button onClick={() => navigate('/shop')} className="text-primary hover:underline">Return to Shop</button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="flex flex-col lg:flex-row lg:gap-12">
        {/* Left Column (Forms) */}
        <div className="w-full lg:w-3/5">
          <div className="mb-8">
            <h1 className="text-secondary dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Checkout</h1>
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="text-primary text-base font-semibold leading-normal">Shipping</span>
              <span className="text-gray-400 text-base font-medium leading-normal">/</span>
              <span className="text-gray-400 hover:text-secondary text-base font-medium leading-normal cursor-pointer">Payment</span>
              <span className="text-gray-400 text-base font-medium leading-normal">/</span>
              <span className="text-gray-400 hover:text-secondary text-base font-medium leading-normal cursor-pointer">Review</span>
            </div>
          </div>

          {/* Shipping Information Card */}
          <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-sm mb-8 border border-border-light dark:border-gray-700">
            <h2 className="text-secondary dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] mb-6">Shipping Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              <label className="flex flex-col sm:col-span-2">
                <p className="text-secondary dark:text-white text-sm font-medium pb-2">Full Name</p>
                <input className="form-input flex w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-3 text-sm focus:border-primary focus:ring-primary text-secondary dark:text-white" placeholder="Enter your full name" />
              </label>
              <label className="flex flex-col sm:col-span-2">
                <p className="text-secondary dark:text-white text-sm font-medium pb-2">Address</p>
                <input className="form-input flex w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-3 text-sm focus:border-primary focus:ring-primary text-secondary dark:text-white" placeholder="1234 Market St." />
              </label>
              <label className="flex flex-col">
                <p className="text-secondary dark:text-white text-sm font-medium pb-2">City</p>
                <input className="form-input flex w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-3 text-sm focus:border-primary focus:ring-primary text-secondary dark:text-white" placeholder="San Francisco" />
              </label>
              <label className="flex flex-col">
                <p className="text-secondary dark:text-white text-sm font-medium pb-2">State / Province</p>
                <input className="form-input flex w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-3 text-sm focus:border-primary focus:ring-primary text-secondary dark:text-white" placeholder="CA" />
              </label>
              <label className="flex flex-col">
                <p className="text-secondary dark:text-white text-sm font-medium pb-2">ZIP / Postal Code</p>
                <input className="form-input flex w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-3 text-sm focus:border-primary focus:ring-primary text-secondary dark:text-white" placeholder="94103" />
              </label>
              <label className="flex flex-col">
                <p className="text-secondary dark:text-white text-sm font-medium pb-2">Country</p>
                <select className="form-select flex w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-3 text-sm focus:border-primary focus:ring-primary text-secondary dark:text-white">
                  <option>United States</option>
                  <option>Canada</option>
                  <option>Mexico</option>
                </select>
              </label>
            </div>
            <div className="mt-6">
              <label className="flex items-center space-x-3">
                <input type="checkbox" defaultChecked className="form-checkbox h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
                <span className="text-sm text-secondary dark:text-white">Billing address is the same as shipping</span>
              </label>
            </div>
          </div>

          {/* Payment Details Card */}
          <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-sm border border-border-light dark:border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-secondary dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Payment Details</h2>
              <div className="flex items-center gap-2">
                <img className="h-6" alt="Visa" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCQa5RwjCR2MocHaIxtb7n9HJF4GKxeSUMWV3k460kIp4347pAFXbxGmZRV_DhK6YOfIYyahGeGyO3fgRrT4MrvtjkXnzENL1W0jUnhRH0T_F3_2n5L2jgIF1kznTA_bScaYpw9uO96vSZumjTQ_6cLm1QOyWrTY0tduAi8Nb7AA8jpJ74-4Hl3QD2NhIq3Io-32e434PPWObHjrhU1fVs3ciwI5oqhvxT9mXAQljL87mWQfuxBSFuKTDy1aoMLg-Ondb-dQ_JMyk"/>
                <img className="h-6" alt="Mastercard" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzoRT6jml5HmPBXF5dw1Z-G1irfbbbp147BLsx8b1swkHXTZQ9Lve7DLI0JZVBv1OkRmkMdy_Wbw-2iw_BxBoxuKHnGTb1pWbuy-kGBUnGzKDvnVwTb6gfWGwSUi2xgPXZ3ngeFfSRwQY29LYpcepwuTAx9XMe6Lv08QmiMj_H7yUfZrZtmREwoYNnorNtr0Xnk8Vrrh-LOMyV4BY7rnEFdRwJZdFjtcdc1_HTilFpfSHyEHO9EB2ScQ8IjzKpmTmy634f3Fbezw0"/>
                <img className="h-6" alt="Amex" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCg_V-IBrm97y0bnNbrwsSx5Zlner6RuvkgP-E1sKMSIHIhq7bMlEHywLCESn3x27RjS6WGax6DKhove_TwwuEQpMpyz8E0a_5EhbOV04uIStQkv_t0FZwU9JzsX6Z5OoSyhiWQt-2X_zR87VW5JPtzDh8OZgOUqUA2E0WFUueohC8Ny09I-BWBOoMCJ2i5DFuMxvQuPXZ45RI5lz1Y7mkb-cjBBcnhkAYxbYZX6Akqf0HMYmrSkcyogyJmIdImY-lnQfZffVugRmM"/>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-x-6 gap-y-5">
              <label className="flex flex-col sm:col-span-4">
                <p className="text-secondary dark:text-white text-sm font-medium pb-2">Cardholder Name</p>
                <input className="form-input flex w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-3 text-sm focus:border-primary focus:ring-primary text-secondary dark:text-white" placeholder="Name as it appears on card" />
              </label>
              <label className="flex flex-col sm:col-span-4">
                <p className="text-secondary dark:text-white text-sm font-medium pb-2">Card Number</p>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">credit_card</span>
                  <input className="form-input flex w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 pl-10 p-3 text-sm focus:border-primary focus:ring-primary text-secondary dark:text-white" placeholder="0000 0000 0000 0000" />
                </div>
              </label>
              <label className="flex flex-col sm:col-span-2">
                <p className="text-secondary dark:text-white text-sm font-medium pb-2">Expiration Date</p>
                <input className="form-input flex w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-3 text-sm focus:border-primary focus:ring-primary text-secondary dark:text-white" placeholder="MM / YY" />
              </label>
              <label className="flex flex-col sm:col-span-2">
                <p className="text-secondary dark:text-white text-sm font-medium pb-2">CVV</p>
                <div className="relative">
                  <input className="form-input flex w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-3 pr-10 text-sm focus:border-primary focus:ring-primary text-secondary dark:text-white" placeholder="123" />
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">lock</span>
                </div>
              </label>
            </div>
          </div>
          <div className="mt-8 flex justify-end">
            <button 
              onClick={handlePlaceOrder}
              className="w-full sm:w-auto flex items-center justify-center rounded-lg h-14 bg-primary text-white gap-2 text-base font-bold px-8 hover:bg-opacity-90 transition-all shadow-md hover:shadow-lg"
            >
              Place Order
            </button>
          </div>
        </div>

        {/* Right Column (Order Summary) */}
        <div className="w-full lg:w-2/5 mt-10 lg:mt-0">
          <div className="sticky top-24">
            <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
              <h2 className="text-secondary dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] mb-6">Order Summary</h2>
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex items-center gap-4">
                    <img className="h-20 w-20 rounded-lg object-cover" alt={item.name} src={item.image}/>
                    <div className="flex-1">
                      <p className="font-semibold text-secondary dark:text-white">{item.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-secondary dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="my-6">
                <div className="flex items-end gap-3">
                  <label className="flex-1 flex-col">
                    <p className="text-secondary dark:text-white text-sm font-medium pb-2">Promo Code</p>
                    <input className="form-input flex w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-3 text-sm focus:border-primary focus:ring-primary text-secondary dark:text-white" placeholder="Enter code"/>
                  </label>
                  <button className="rounded-lg bg-gray-200 dark:bg-gray-600 px-5 py-3 text-sm font-bold text-secondary dark:text-white hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">Apply</button>
                </div>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-3">
                <div className="flex justify-between text-sm">
                  <p className="text-gray-600 dark:text-gray-400">Subtotal</p>
                  <p className="text-secondary dark:text-white font-medium">${cartTotal.toFixed(2)}</p>
                </div>
                <div className="flex justify-between text-sm">
                  <p className="text-gray-600 dark:text-gray-400">Shipping</p>
                  <p className="text-secondary dark:text-white font-medium">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</p>
                </div>
                <div className="flex justify-between text-sm">
                  <p className="text-gray-600 dark:text-gray-400">Taxes</p>
                  <p className="text-secondary dark:text-white font-medium">${taxes.toFixed(2)}</p>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-3 mt-3 flex justify-between font-bold text-base">
                  <p className="text-secondary dark:text-white">Total</p>
                  <p className="text-secondary dark:text-white">${total.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;