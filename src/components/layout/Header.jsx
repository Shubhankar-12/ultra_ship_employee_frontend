import React from 'react';
import { Menu, Bell, Search, HelpCircle } from 'lucide-react';

const Header = ({ toggleSidebar }) => {
    return (
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 md:px-8 sticky top-0 z-30">
            <div className="flex items-center">
                <button onClick={toggleSidebar} className="md:hidden p-2 rounded-md hover:bg-gray-100 mr-4 text-gray-600">
                    <Menu size={24} />
                </button>

                <div className="hidden md:flex items-center relative">
                    <Search size={18} className="absolute left-3 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search employees..."
                        className="pl-10 pr-4 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-64 transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center space-x-2 md:space-x-4">
                <div className="hidden md:flex items-center space-x-1 mr-2">
                    <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors">
                        <HelpCircle size={20} />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors relative">
                        <Bell size={20} />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>
                </div>

                <div className="h-8 w-px bg-gray-200 hidden md:block mx-2"></div>

                <div className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-1.5 rounded-lg transition-colors">
                    <img
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100"
                        alt="Profile"
                        className="w-8 h-8 rounded-full object-cover border border-gray-200"
                    />
                    <div className="hidden md:block text-left">
                        <p className="text-sm font-medium text-gray-700 leading-none">John Doe</p>
                        <p className="text-xs text-gray-500 mt-1">Admin</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
