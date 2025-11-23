import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignUp: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/account');
  };

  return (
    <div className="flex flex-1 items-center justify-center py-12 sm:py-20 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 p-8 sm:p-12 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
          <div className="text-center mb-10">
            <p className="text-secondary dark:text-white text-3xl sm:text-4xl font-black leading-tight tracking-tighter">Create Your Account</p>
          </div>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <label className="flex flex-col w-full">
              <p className="text-secondary dark:text-white text-sm font-medium leading-normal pb-2">Full Name</p>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-secondary dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 h-12 placeholder:text-gray-400 px-4 text-base font-normal leading-normal transition-shadow" placeholder="Enter your full name" type="text" required/>
            </label>
            <label className="flex flex-col w-full">
              <p className="text-secondary dark:text-white text-sm font-medium leading-normal pb-2">Email</p>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-secondary dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 h-12 placeholder:text-gray-400 px-4 text-base font-normal leading-normal transition-shadow" placeholder="Enter your email address" type="email" required/>
            </label>
            <label className="flex flex-col w-full">
              <p className="text-secondary dark:text-white text-sm font-medium leading-normal pb-2">Password</p>
              <div className="relative flex w-full flex-1 items-stretch rounded-lg">
                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-l-lg text-secondary dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 border-y border-l border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 h-12 placeholder:text-gray-400 px-4 pr-2 text-base font-normal leading-normal transition-shadow" placeholder="Create a password" type="password" required/>
                <div className="text-gray-500 flex border-y border-r border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 items-center justify-center px-3 rounded-r-lg">
                  <span className="material-symbols-outlined text-xl cursor-pointer">visibility_off</span>
                </div>
              </div>
            </label>
            <label className="flex flex-col w-full">
              <p className="text-secondary dark:text-white text-sm font-medium leading-normal pb-2">Confirm Password</p>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-secondary dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 h-12 placeholder:text-gray-400 px-4 text-base font-normal leading-normal transition-shadow" placeholder="Confirm your password" type="password" required/>
            </label>
            <div className="space-y-2">
              <p className="text-xs font-medium text-gray-500">Password strength</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 rounded-full bg-accent/30"></div>
                <div className="flex-1 h-2 rounded-full bg-gray-200 dark:bg-gray-600"></div>
                <div className="flex-1 h-2 rounded-full bg-gray-200 dark:bg-gray-600"></div>
                <div className="flex-1 h-2 rounded-full bg-gray-200 dark:bg-gray-600"></div>
              </div>
            </div>
            <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-4 bg-primary hover:bg-primary/90 text-white text-base font-bold leading-normal tracking-wide shadow-sm transition-all hover:shadow-md">
              <span className="truncate">Sign Up</span>
            </button>
          </form>
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Already have an account? <Link to="/signin" className="font-bold text-primary hover:underline">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;