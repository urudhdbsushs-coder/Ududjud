
import React from 'react';

interface LanguageModalProps {
    isOpen: boolean;
    onSelectLanguage: (lang: string) => void;
}

export const LanguageModal: React.FC<LanguageModalProps> = ({ isOpen, onSelectLanguage }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-[#16213E] p-8 rounded-lg shadow-2xl text-center fade-in border border-gray-700">
                <h2 className="text-2xl font-bold mb-6 text-white">Choose Your Language</h2>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button onClick={() => onSelectLanguage('en')} className="lang-btn px-6 py-3 bg-[#E94560] text-white rounded-lg font-semibold hover:bg-[#c7344d] transition-colors">English</button>
                    <button onClick={() => onSelectLanguage('hi')} className="lang-btn px-6 py-3 bg-[#E94560] text-white rounded-lg font-semibold hover:bg-[#c7344d] transition-colors">हिन्दी</button>
                    <button onClick={() => onSelectLanguage('bn')} className="lang-btn px-6 py-3 bg-[#E94560] text-white rounded-lg font-semibold hover:bg-[#c7344d] transition-colors">বাংলা</button>
                </div>
            </div>
        </div>
    );
};
