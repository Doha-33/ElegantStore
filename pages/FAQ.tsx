import React from 'react';

const FAQ: React.FC = () => {
  return (
    <div className="px-4 sm:px-8 lg:px-16 py-10 flex justify-center">
      <div className="flex flex-col max-w-4xl flex-1 gap-8">
        {/* PageHeading */}
        <div className="flex flex-col items-center text-center gap-2">
          <p className="text-secondary dark:text-white text-4xl sm:text-5xl font-black leading-tight tracking-tighter">How can we help?</p>
          <p className="text-secondary/70 dark:text-gray-400 text-lg font-normal leading-normal max-w-md">Find answers to your questions, or contact our support team for more help.</p>
        </div>
        
        {/* SearchBar */}
        <div className="w-full">
          <label className="flex flex-col min-w-40 h-14 w-full relative">
            <div className="absolute left-4 top-0 bottom-0 flex items-center text-gray-400">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input 
              className="form-input flex w-full flex-1 resize-none overflow-hidden rounded-lg text-secondary dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 h-full placeholder:text-gray-400 pl-12 pr-4 text-base font-normal shadow-sm" 
              placeholder="Search for answers..." 
            />
          </label>
        </div>
        
        {/* Chips */}
        <div className="flex gap-3 flex-wrap justify-center">
          <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary px-5 text-white shadow-sm">
            <p className="text-sm font-semibold leading-normal">Shipping & Delivery</p>
          </button>
          {['Returns & Exchanges', 'Payments', 'Account & Profile', 'Product Information'].map((chip) => (
            <button key={chip} className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-gray-800 px-5 border border-gray-200 dark:border-gray-700 text-secondary dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm">
              <p className="text-sm font-semibold leading-normal">{chip}</p>
            </button>
          ))}
        </div>
        
        {/* Accordions */}
        <div className="flex flex-col pt-6 gap-3">
          <details className="flex flex-col rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-5 py-2 group shadow-sm" open>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-2">
              <p className="text-secondary dark:text-white text-base font-semibold">What are the shipping options available?</p>
              <div className="text-secondary/80 dark:text-gray-400 group-open:rotate-180 transition-transform">
                <span className="material-symbols-outlined">expand_more</span>
              </div>
            </summary>
            <p className="text-secondary/70 dark:text-gray-400 text-sm font-normal leading-relaxed pb-3">
              We offer standard, expedited, and next-day shipping options. Costs and delivery times vary based on your location and the selected shipping method. You can view the specific details for your order at checkout.
            </p>
          </details>
          
          <details className="flex flex-col rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-5 py-2 group shadow-sm">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-2">
              <p className="text-secondary dark:text-white text-base font-semibold">How can I track my order?</p>
              <div className="text-secondary/80 dark:text-gray-400 group-open:rotate-180 transition-transform">
                <span className="material-symbols-outlined">expand_more</span>
              </div>
            </summary>
            <p className="text-secondary/70 dark:text-gray-400 text-sm font-normal leading-relaxed pb-3">
              Once your order has shipped, you will receive an email with a tracking number and a link to the carrier's website. You can use this to monitor your package's journey to your doorstep.
            </p>
          </details>
          
          <details className="flex flex-col rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-5 py-2 group shadow-sm">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-2">
              <p className="text-secondary dark:text-white text-base font-semibold">What is your return policy?</p>
              <div className="text-secondary/80 dark:text-gray-400 group-open:rotate-180 transition-transform">
                <span className="material-symbols-outlined">expand_more</span>
              </div>
            </summary>
            <p className="text-secondary/70 dark:text-gray-400 text-sm font-normal leading-relaxed pb-3">
              We offer a 30-day return policy for unused and unopened items. Please visit our Returns page to initiate a return and for more detailed information on the process.
            </p>
          </details>

           <details className="flex flex-col rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-5 py-2 group shadow-sm">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-2">
              <p className="text-secondary dark:text-white text-base font-semibold">How do I update my account information?</p>
              <div className="text-secondary/80 dark:text-gray-400 group-open:rotate-180 transition-transform">
                <span className="material-symbols-outlined">expand_more</span>
              </div>
            </summary>
            <p className="text-secondary/70 dark:text-gray-400 text-sm font-normal leading-relaxed pb-3">
               You can update your personal information, shipping addresses, and payment methods by logging into your account and navigating to the "My Profile" section.
            </p>
          </details>

           <details className="flex flex-col rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-5 py-2 group shadow-sm">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-2">
              <p className="text-secondary dark:text-white text-base font-semibold">Are the product materials sustainable?</p>
              <div className="text-secondary/80 dark:text-gray-400 group-open:rotate-180 transition-transform">
                <span className="material-symbols-outlined">expand_more</span>
              </div>
            </summary>
            <p className="text-secondary/70 dark:text-gray-400 text-sm font-normal leading-relaxed pb-3">
               We are committed to sustainability. Many of our products are made from recycled or ethically sourced materials. Look for the "Sustainable Choice" badge on product pages for more details.
            </p>
          </details>
        </div>
      </div>
    </div>
  );
};

export default FAQ;