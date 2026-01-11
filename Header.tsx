
import React from 'react';

interface HeaderProps {
    searchTerm: string;
    onSearchChange: (value: string) => void;
    getText: (key: string) => string;
}

export const Header: React.FC<HeaderProps> = ({ searchTerm, onSearchChange, getText }) => {
    return (
        <header className="bg-[#16213E] text-white p-6 rounded-xl shadow-lg mb-8 fade-in">
            <div className="text-center mb-4">
                <h1 className="text-4xl font-extrabold">{getText('main_title')}</h1>
            </div>
            <p className="text-center text-lg text-gray-300 mb-6">{getText('main_subtitle')}</p>
            <div className="max-w-2xl mx-auto">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <i className="fas fa-search text-gray-400"></i>
                    </div>
                    <input
                        type="text"
                        id="searchInput"
                        placeholder={getText('search_placeholder')}
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="w-full p-3 pl-10 rounded-full bg-[#1A1A2E] text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#E94560] transition-all duration-300"
                    />
                </div>
            </div>
        </header>
    );
};
