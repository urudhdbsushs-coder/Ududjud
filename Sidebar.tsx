
import React from 'react';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
    getText: (key: string) => string;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, getText }) => {
    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black bg-opacity-60 z-40 transition-opacity duration-300 ${
                    isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                onClick={onClose}
                aria-hidden="true"
            ></div>

            {/* Sidebar Panel - Redesigned */}
            <div
                id="sidebar"
                className={`fixed top-0 right-0 h-full w-80 bg-gray-50 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
                    isOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="sidebar-title"
            >
                {/* Sidebar Header */}
                <div className="flex-shrink-0 bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 flex justify-between items-center">
                    <h2 id="sidebar-title" className="text-xl font-bold">{getText('menu_title')}</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/20 rounded-full transition-colors"
                        aria-label="Close menu"
                    >
                        <i className="fas fa-times text-xl"></i>
                    </button>
                </div>

                {/* User Profile Section */}
                <div className="p-6 flex flex-col items-center border-b border-gray-200">
                    <img
                        src="https://i.pravatar.cc/150?u=a042581f4e29026704d" // Placeholder avatar
                        alt="User Avatar"
                        className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
                    />
                    <h3 className="mt-4 text-xl font-semibold text-gray-800">{getText('user_name_placeholder')}</h3>
                    <p className="text-sm text-gray-500">{getText('user_email_placeholder')}</p>
                </div>

                {/* Navigation Links */}
                <nav className="flex-grow p-4 space-y-2">
                    <a href="#" className="flex items-center gap-4 p-3 rounded-lg text-gray-700 hover:bg-blue-100 hover:text-blue-600 transition-all duration-200 group">
                        <i className="fas fa-home w-6 text-center text-lg text-gray-500 group-hover:text-blue-600 transition-colors"></i>
                        <span className="font-semibold">{getText('menu_home')}</span>
                    </a>
                    <a href="#" className="flex items-center gap-4 p-3 rounded-lg text-gray-700 hover:bg-blue-100 hover:text-blue-600 transition-all duration-200 group">
                        <i className="fas fa-info-circle w-6 text-center text-lg text-gray-500 group-hover:text-blue-600 transition-colors"></i>
                        <span className="font-semibold">{getText('menu_about')}</span>
                    </a>
                    <a href="#" className="flex items-center gap-4 p-3 rounded-lg text-gray-700 hover:bg-blue-100 hover:text-blue-600 transition-all duration-200 group">
                        <i className="fas fa-envelope w-6 text-center text-lg text-gray-500 group-hover:text-blue-600 transition-colors"></i>
                        <span className="font-semibold">{getText('menu_contact')}</span>
                    </a>
                </nav>

                {/* Sidebar Footer */}
                <div className="flex-shrink-0 p-4 border-t border-gray-200">
                    <button className="w-full flex items-center justify-center gap-3 p-3 rounded-lg text-white font-bold bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 shadow-md hover:shadow-lg transition-all duration-300">
                        <i className="fas fa-sign-out-alt"></i>
                        <span>{getText('menu_logout')}</span>
                    </button>
                </div>
            </div>
        </>
    );
};
