import React, { useState, useEffect, useRef } from 'react';
import { MoreVertical, Mail, Phone, MapPin, Edit, Flag, Trash2 } from 'lucide-react';

const EmployeeCard = ({ employee, onClick }) => {
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null);

    const handleMenuClick = (e) => {
        e.stopPropagation();
        setShowMenu(!showMenu);
    };

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'active': return 'bg-green-100 text-green-700 border-green-200';
            case 'inactive': return 'bg-gray-100 text-gray-700 border-gray-200';
            case 'on leave': return 'bg-amber-100 text-amber-700 border-amber-200';
            default: return 'bg-blue-100 text-blue-700 border-blue-200';
        }
    };

    return (
        <div
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer relative group overflow-visible"
            onClick={() => onClick(employee)}
        >
            <div className="absolute top-4 right-4 z-10" ref={menuRef}>
                <button
                    onClick={handleMenuClick}
                    className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                >
                    <MoreVertical size={20} />
                </button>

                {showMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-20 animate-in fade-in zoom-in-95 duration-200">
                        <button className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center transition-colors">
                            <Edit size={16} className="mr-3 text-gray-400" /> Edit Profile
                        </button>
                        <button className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center transition-colors">
                            <Flag size={16} className="mr-3 text-gray-400" /> Flag Issue
                        </button>
                        <div className="h-px bg-gray-100 my-1"></div>
                        <button className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 flex items-center transition-colors">
                            <Trash2 size={16} className="mr-3" /> Delete
                        </button>
                    </div>
                )}
            </div>

            <div className="flex flex-col items-center text-center mb-6">
                <div className="relative mb-4 group-hover:scale-105 transition-transform duration-300">
                    <img
                        src={employee.avatar}
                        alt={employee.name}
                        className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                    />
                    <span className={`absolute bottom-1 right-1 w-5 h-5 border-4 border-white rounded-full ${employee.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{employee.name}</h3>
                <p className="text-sm text-indigo-600 font-medium mb-3">{employee.role}</p>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(employee.status)}`}>
                    {employee.status}
                </span>
            </div>

            <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-500 bg-gray-50 p-2 rounded-lg">
                    <Mail size={16} className="mr-3 text-gray-400 min-w-[16px]" />
                    <span className="truncate">{employee.email}</span>
                </div>
                <div className="flex items-center text-sm text-gray-500 bg-gray-50 p-2 rounded-lg">
                    <Phone size={16} className="mr-3 text-gray-400 min-w-[16px]" />
                    <span>{employee.phone}</span>
                </div>
            </div>
        </div>
    );
};

export default EmployeeCard;
