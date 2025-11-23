import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignIn: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    navigate('/account');
  };

  return (
    <div className="flex flex-1 items-center justify-center py-12 sm:py-24 px-4 bg-background-light dark:bg-background-dark">
      <div className="w-full max-w-md space-y-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 md:p-10 border border-border-light/50 dark:border-gray-700">
          <div className="flex flex-col gap-4 mb-8">
            <h1 className="text-secondary dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tighter text-center">Welcome Back</h1>
            <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal text-center">Sign in to continue your shopping experience.</p>
          </div>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="flex flex-col">
              <label className="text-secondary dark:text-white text-sm font-medium leading-normal pb-2" htmlFor="email">Email Address</label>
              <input 
                id="email" 
                type="email" 
                required 
                placeholder="you@example.com"
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-secondary dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary border border-border-light dark:border-gray-600 bg-transparent focus:border-primary/50 h-12 placeholder:text-gray-400 p-[15px] text-base font-normal leading-normal transition-all"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-secondary dark:text-white text-sm font-medium leading-normal pb-2" htmlFor="password">Password</label>
              <div className="relative flex w-full flex-1 items-stretch rounded-lg">
                <input 
                  id="password" 
                  type="password" 
                  required 
                  placeholder="Enter your password"
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-secondary dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary border border-border-light dark:border-gray-600 bg-transparent focus:border-primary/50 h-12 placeholder:text-gray-400 p-[15px] pr-10 text-base font-normal leading-normal transition-all"
                />
                <button type="button" className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 dark:text-gray-400 cursor-pointer">
                  <span className="material-symbols-outlined">visibility</span>
                </button>
              </div>
            </div>
            <div className="text-right">
              <a href="#" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">Forgot Password?</a>
            </div>
            <button 
              type="submit" 
              className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 bg-primary text-white text-base font-bold leading-normal tracking-wide transition-all hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-gray-900 shadow-md hover:shadow-lg"
            >
              Sign In
            </button>
          </form>
          <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
            Don't have an account? <Link to="/signup" className="font-medium text-primary hover:text-primary/80 transition-colors">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;