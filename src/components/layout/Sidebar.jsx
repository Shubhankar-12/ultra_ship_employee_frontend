import React, { useState } from 'react';
import { Home, Users, Settings, ChevronDown, ChevronRight, LogOut, X, ChevronLeft } from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar, isCollapsed, toggleCollapse }) => {
    const [isSubMenuOpen, setIsSubMenuOpen] = useState(true);

    return (
        <aside
            className={`fixed inset-y-0 left-0 z-50 bg-white border-r border-gray-200 transform transition-all duration-300 ease-in-out 
      ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
      md:translate-x-0 md:static md:inset-0 flex flex-col
      ${isCollapsed ? 'w-20' : 'w-64'}
      `}
        >
            <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} h-16 px-4 border-b border-gray-100`}>
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-lg">E</span>
                    </div>
                    {!isCollapsed && <span className="text-xl font-bold text-gray-900 whitespace-nowrap">EmpManager</span>}
                </div>
                <button onClick={toggleSidebar} className="md:hidden p-1 rounded-md hover:bg-gray-100 text-gray-500">
                    <X size={24} />
                </button>
            </div>

            <nav className="flex-1 p-3 space-y-1 overflow-y-auto overflow-x-hidden">
                <a href="#" className={`flex items-center px-3 py-3 text-gray-600 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors group ${isCollapsed ? 'justify-center' : ''}`}>
                    <Home size={20} className={`${isCollapsed ? '' : 'mr-3'} text-gray-400 group-hover:text-indigo-600 flex-shrink-0`} />
                    {!isCollapsed && <span className="font-medium whitespace-nowrap">Dashboard</span>}
                </a>

                <div>
                    <button
                        onClick={() => !isCollapsed && setIsSubMenuOpen(!isSubMenuOpen)}
                        className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} w-full px-3 py-3 rounded-lg transition-colors group ${isSubMenuOpen && !isCollapsed ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'}`}
                    >
                        <div className="flex items-center">
                            <Users size={20} className={`${isCollapsed ? '' : 'mr-3'} ${isSubMenuOpen && !isCollapsed ? 'text-indigo-600' : 'text-gray-400 group-hover:text-indigo-600'} flex-shrink-0`} />
                            {!isCollapsed && <span className="font-medium whitespace-nowrap">Employees</span>}
                        </div>
                        {!isCollapsed && (isSubMenuOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />)}
                    </button>

                    {isSubMenuOpen && !isCollapsed && (
                        <div className="mt-1 space-y-1">
                            <a href="#" className="flex items-center pl-10 pr-4 py-2 text-sm text-indigo-600 bg-indigo-50/50 rounded-md font-medium whitespace-nowrap">
                                All Employees
                            </a>
                            <a href="#" className="flex items-center pl-10 pr-4 py-2 text-sm text-gray-500 rounded-md hover:text-indigo-600 hover:bg-indigo-50 transition-colors whitespace-nowrap">
                                Departments
                            </a>
                            <a href="#" className="flex items-center pl-10 pr-4 py-2 text-sm text-gray-500 rounded-md hover:text-indigo-600 hover:bg-indigo-50 transition-colors whitespace-nowrap">
                                Onboarding
                            </a>
                        </div>
                    )}
                </div>

                <a href="#" className={`flex items-center px-3 py-3 text-gray-600 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors group ${isCollapsed ? 'justify-center' : ''}`}>
                    <Settings size={20} className={`${isCollapsed ? '' : 'mr-3'} text-gray-400 group-hover:text-indigo-600 flex-shrink-0`} />
                    {!isCollapsed && <span className="font-medium whitespace-nowrap">Settings</span>}
                </a>
            </nav>

            <div className="p-3 border-t border-gray-100 space-y-2">
                <button
                    onClick={toggleCollapse}
                    className={`hidden md:flex items-center ${isCollapsed ? 'justify-center' : ''} w-full px-3 py-2 text-gray-500 rounded-lg hover:bg-gray-100 transition-colors`}
                >
                    {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                    {!isCollapsed && <span className="ml-3 font-medium text-sm">Collapse Sidebar</span>}
                </button>

                <a href="#" className={`flex items-center px-3 py-3 text-gray-600 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors group ${isCollapsed ? 'justify-center' : ''}`}>
                    <LogOut size={20} className={`${isCollapsed ? '' : 'mr-3'} text-gray-400 group-hover:text-red-600 flex-shrink-0`} />
                    {!isCollapsed && <span className="font-medium whitespace-nowrap">Logout</span>}
                </a>
            </div>
        </aside>
    );
};

export default Sidebar;
