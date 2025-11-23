import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      {/* PageHeading */}
      <div className="text-center mb-12 md:mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-secondary dark:text-white">We'd Love to Hear From You</h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Have questions about our products, an order, or anything else? We're here to help.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
        {/* Left Column: Contact Form */}
        <div className="lg:col-span-3 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-secondary dark:text-white mb-6">Send us a Message</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <label className="flex flex-col">
                <p className="text-sm font-medium pb-2 dark:text-gray-300">Your Name</p>
                <input className="form-input flex w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 h-12 px-4 text-base focus:border-primary focus:ring-primary" placeholder="Enter your full name" type="text"/>
              </label>
              <label className="flex flex-col">
                <p className="text-sm font-medium pb-2 dark:text-gray-300">Email Address</p>
                <input className="form-input flex w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 h-12 px-4 text-base focus:border-primary focus:ring-primary" placeholder="you@example.com" type="email"/>
              </label>
            </div>
            <label className="flex flex-col">
              <p className="text-sm font-medium pb-2 dark:text-gray-300">Subject</p>
              <input className="form-input flex w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 h-12 px-4 text-base focus:border-primary focus:ring-primary" placeholder="e.g. Question about my order" type="text"/>
            </label>
            <label className="flex flex-col">
              <p className="text-sm font-medium pb-2 dark:text-gray-300">Your Message</p>
              <textarea className="form-textarea w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-4 text-base focus:border-primary focus:ring-primary" placeholder="Write your message here..." rows={6}></textarea>
            </label>
            <div>
              <button className="w-full flex items-center justify-center rounded-lg h-12 px-6 bg-primary text-white text-base font-bold tracking-wide hover:bg-primary/90 transition-colors" type="submit">
                Submit Message
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Contact Details & Map */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-secondary dark:text-white mb-4">Get in Touch</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <span className="material-symbols-outlined text-primary text-2xl">mail</span>
                </div>
                <div>
                  <h3 className="font-semibold dark:text-gray-200">Email</h3>
                  <a className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors" href="mailto:support@elegantstore.com">support@elegantstore.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <span className="material-symbols-outlined text-primary text-2xl">phone</span>
                </div>
                <div>
                  <h3 className="font-semibold dark:text-gray-200">Phone</h3>
                  <a className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors" href="tel:+1234567890">+1 (234) 567-890</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <span className="material-symbols-outlined text-primary text-2xl">location_on</span>
                </div>
                <div>
                  <h3 className="font-semibold dark:text-gray-200">Address</h3>
                  <p className="text-gray-600 dark:text-gray-400">123 Fashion Ave, Suite 100<br/>New York, NY 10001</p>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full h-64 md:h-80 bg-gray-200 dark:bg-gray-700 rounded-xl shadow-md overflow-hidden">
            <img className="w-full h-full object-cover" alt="Map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0Gmj5tOwvAIgl7q-YO59VlIequ2eIEjjqgFs1qJgIVRRmmKiL5SkicaG4LlBBXWFJ5o4NIwd9U3rVUOZ7bWYXa6viu9KOzwwtZuO9ZDYNIQY85KOZ0z3sHEvPVoC1xHRAKcBHGc6vCoVZjuzd0LvllbRseyOBSwp8GVAxTbSqf0YeRWZYytamMnP4jhzah7JUuv0kPjb_EVxxZ09T-WKg8BIZi0VzIOtAvYPkaH8YHIp9OVOf2f7LesywfZBfHMTDwzmCH73I-0U"/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;