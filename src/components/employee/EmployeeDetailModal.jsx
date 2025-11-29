import React from 'react';
import { X, Mail, Phone, MapPin, Calendar, Briefcase, User, Shield } from 'lucide-react';

const EmployeeDetailModal = ({ employee, onClose }) => {
    if (!employee) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <div
                className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto transform transition-all animate-in fade-in zoom-in-95 duration-200">
                <div className="absolute top-0 left-0 w-full h-20 sm:h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-md"
                >
                    <X size={20} />
                </button>

                <div className="relative px-4 pt-10 pb-6 sm:px-8 sm:pt-16 sm:pb-8">
                    <div className="flex flex-col sm:flex-row items-start sm:items-end mb-6">
                        <img
                            src={employee.avatar}
                            alt={employee.name}
                            className="w-20 h-20 sm:w-32 sm:h-32 rounded-2xl object-cover border-4 border-white shadow-lg"
                        />
                        <div className="mt-4 sm:mt-0 sm:ml-6 mb-2">
                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{employee.name}</h2>
                            <p className="text-base sm:text-lg text-indigo-600 font-medium">{employee.role}</p>
                        </div>
                        <div className="mt-4 sm:ml-auto sm:mb-4">
                            <span className={`px-4 py-1.5 rounded-full text-sm font-bold border ${employee.status === 'Active' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-gray-100 text-gray-700 border-gray-200'
                                }`}>
                                {employee.status}
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-6 sm:mt-8">
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Contact Info</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center text-gray-700">
                                        <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center mr-3 text-indigo-600">
                                            <Mail size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Email</p>
                                            <p className="font-medium text-sm sm:text-base">{employee.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center text-gray-700">
                                        <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center mr-3 text-indigo-600">
                                            <Phone size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Phone</p>
                                            <p className="font-medium text-sm sm:text-base">{employee.phone}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center text-gray-700">
                                        <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center mr-3 text-indigo-600">
                                            <MapPin size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Location</p>
                                            <p className="font-medium text-sm sm:text-base">{employee.location}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">About</h3>
                                <p className="text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100 text-sm sm:text-base">
                                    {employee.bio}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Employment Details</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center text-gray-700">
                                        <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center mr-3 text-purple-600">
                                            <Briefcase size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Department</p>
                                            <p className="font-medium text-sm sm:text-base">{employee.department}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center text-gray-700">
                                        <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center mr-3 text-purple-600">
                                            <Calendar size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Join Date</p>
                                            <p className="font-medium text-sm sm:text-base">{employee.joinDate}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center text-gray-700">
                                        <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center mr-3 text-purple-600">
                                            <User size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Manager</p>
                                            <p className="font-medium text-sm sm:text-base">{employee.manager}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center text-gray-700">
                                        <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center mr-3 text-purple-600">
                                            <Shield size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Employee ID</p>
                                            <p className="font-medium text-sm sm:text-base">#{employee.id.toString().padStart(4, '0')}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 pt-6 border-t border-gray-100 flex justify-end space-x-3">
                        <button className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-colors text-sm sm:text-base">
                            Cancel
                        </button>
                        <button className="px-6 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 font-medium shadow-md shadow-indigo-200 transition-all text-sm sm:text-base">
                            Edit Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeDetailModal;
