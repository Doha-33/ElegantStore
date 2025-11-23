import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ORDERS } from '../constants';

const Account: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/signin');
  };

  return (
    <div className="w-full grow">
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* PageHeading */}
        <div className="mb-8">
          <p className="text-secondary dark:text-white text-4xl font-black leading-tight tracking-tight">My Account</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* SideNavBar */}
          <aside className="md:col-span-3">
            <div className="flex h-full flex-col justify-between rounded-lg bg-white dark:bg-gray-800 p-4 shadow-sm border border-border-light dark:border-gray-700">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 border-b border-border-light dark:border-gray-700 pb-4">
                  <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCbnQunK_PzokR0XpPSZcCL8WIwzXUAzkfibZjCBgGqmauKs45MI0TUw0b5I8hOut5KGKRZLJimPQKKs5LbxEwPHM2lKCxtJltJI5upE3qvwTb-roj2ghShZpXsAQNlehDjXEeSE0PHYQ8oad6MO65mtnGTGBKwdjVj33x7AjqXi0bIRnxS9uRQnwxWiVxOZTAyWUE_GI_xTYP3j7VLIfGtRHue3zpqmSYwjf-puqns4s1170yNay7DJHSauPdNrSezu1tc4QudGeY")'}}></div>
                  <div className="flex flex-col">
                    <h1 className="text-secondary dark:text-white text-base font-bold">Eleanor Vance</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-normal">eleanor.v@example.com</p>
                  </div>
                </div>
                <nav className="flex flex-col gap-2">
                  <a className="flex items-center gap-3 px-3 py-2.5 rounded-md text-secondary dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" href="#">
                    <span className="material-symbols-outlined text-xl">person</span>
                    <p className="text-sm font-medium">My Profile</p>
                  </a>
                  <a className="flex items-center gap-3 px-3 py-2.5 rounded-md text-secondary dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" href="#">
                    <span className="material-symbols-outlined text-xl">home</span>
                    <p className="text-sm font-medium">My Addresses</p>
                  </a>
                  <a className="flex items-center gap-3 px-3 py-2.5 rounded-md bg-primary/10 text-primary transition-colors" href="#">
                    <span className="material-symbols-outlined text-xl" style={{fontVariationSettings: "'FILL' 1"}}>inventory_2</span>
                    <p className="text-sm font-bold">My Orders</p>
                  </a>
                </nav>
              </div>
              <div className="mt-8">
                <button 
                  onClick={handleLogout}
                  className="flex w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-10 px-4 bg-gray-200 dark:bg-gray-700 text-secondary dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 text-sm font-bold leading-normal"
                >
                  <span className="truncate">Logout</span>
                </button>
              </div>
            </div>
          </aside>
          
          {/* Content Panel */}
          <div className="md:col-span-9 flex flex-col gap-8">
            {/* Profile Card */}
            <div className="rounded-lg shadow-sm bg-white dark:bg-gray-800 p-6 border border-border-light dark:border-gray-700">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-secondary dark:text-white text-lg font-bold leading-tight tracking-tight">My Profile</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage your personal information and password.</p>
                </div>
                <button className="flex min-w-[84px] max-w-fit cursor-pointer items-center justify-center overflow-hidden rounded-md h-9 px-4 bg-primary text-white text-sm font-medium shadow-sm hover:bg-primary/90">
                  <span className="truncate">Edit Profile</span>
                </button>
              </div>
              <div className="border-t border-border-light dark:border-gray-700 mt-6 pt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Full Name</p>
                  <p className="text-secondary dark:text-white text-base font-normal mt-1">Eleanor Vance</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Email Address</p>
                  <p className="text-secondary dark:text-white text-base font-normal mt-1">eleanor.v@example.com</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Phone Number</p>
                  <p className="text-secondary dark:text-white text-base font-normal mt-1">(555) 123-4567</p>
                </div>
              </div>
            </div>

            {/* Address Card */}
            <div className="rounded-lg shadow-sm bg-white dark:bg-gray-800 p-6 border border-border-light dark:border-gray-700">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-secondary dark:text-white text-lg font-bold leading-tight tracking-tight">Address Management</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Edit or add new shipping addresses.</p>
                </div>
                <button className="flex min-w-[84px] max-w-fit cursor-pointer items-center justify-center overflow-hidden rounded-md h-9 px-4 bg-primary text-white text-sm font-medium shadow-sm hover:bg-primary/90">
                  <span className="truncate">Add New Address</span>
                </button>
              </div>
              <div className="border-t border-border-light dark:border-gray-700 mt-6 pt-6">
                <p className="text-secondary dark:text-white text-base font-normal">123 Coral Way, Mintville, 12345, USA</p>
              </div>
            </div>

            {/* Orders Card */}
            <div className="rounded-lg shadow-sm bg-white dark:bg-gray-800 border border-border-light dark:border-gray-700">
              <div className="p-6">
                <h3 className="text-secondary dark:text-white text-lg font-bold leading-tight tracking-tight">My Orders</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">View your order history and track current orders.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 dark:bg-gray-700/50 text-xs text-gray-500 dark:text-gray-400 uppercase">
                    <tr>
                      <th className="px-6 py-3 font-medium" scope="col">Order ID</th>
                      <th className="px-6 py-3 font-medium" scope="col">Date</th>
                      <th className="px-6 py-3 font-medium" scope="col">Total</th>
                      <th className="px-6 py-3 font-medium" scope="col">Status</th>
                      <th className="px-6 py-3 font-medium text-right" scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-light dark:divide-gray-700">
                    {ORDERS.map((order) => (
                      <tr key={order.id} className="text-secondary dark:text-gray-300">
                        <td className="px-6 py-4 font-mono text-xs">{order.id}</td>
                        <td className="px-6 py-4">{order.date}</td>
                        <td className="px-6 py-4">${order.total.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            order.status === 'Delivered' ? 'bg-accent/20 text-green-800 dark:text-accent' :
                            order.status === 'Shipped' ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300' :
                            'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-300'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="font-medium text-primary hover:underline">View Details</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;