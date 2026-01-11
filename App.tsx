
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageSlider } from './components/ImageSlider';
import { FileGrid } from './components/FileGrid';
import { LanguageModal } from './components/LanguageModal';
import { Toast } from './components/Toast';
import { AdSlot } from './components/AdSlot';
import { getFiles, getSlides, getAdSettings, getGeneralSettings } from './services/api';
import type { FileData, SlideData, AdSettings, GeneralSettings } from './types';
import { translations } from './constants';

// Declare the adexora function on the window object
declare global {
    interface Window {
        showAdexora: () => Promise<void>;
    }
}

const App: React.FC = () => {
    const [files, setFiles] = useState<FileData[]>([]);
    const [slides, setSlides] = useState<SlideData[]>([]);
    const [adSettings, setAdSettings] = useState<AdSettings | null>(null);
    const [generalSettings, setGeneralSettings] = useState<GeneralSettings>({ timerDuration: 10 });
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [lang, setLang] = useState<string>('en');
    const [isLangModalOpen, setIsLangModalOpen] = useState(false);

    const [toastMessage, setToastMessage] = useState('');
    const [toastKey, setToastKey] = useState(0);

    useEffect(() => {
        const savedLang = localStorage.getItem('userLanguage');
        if (savedLang && translations[savedLang]) {
            setLang(savedLang);
            document.documentElement.lang = savedLang;
        } else {
            setIsLangModalOpen(true);
        }
    }, []);

    const showToast = useCallback((message: string) => {
        setToastMessage(message);
        setToastKey(prev => prev + 1);
    }, []);

    const getText = useCallback((key: string, params: Record<string, string | number> = {}) => {
        let text = (translations[lang] as Record<string, string>)?.[key] || key;
        for (const param in params) {
            text = text.replace(`{${param}}`, String(params[param]));
        }
        return text;
    }, [lang]);

    const handleSelectLanguage = (selectedLang: string) => {
        setLang(selectedLang);
        document.documentElement.lang = selectedLang;
        localStorage.setItem('userLanguage', selectedLang);
        setIsLangModalOpen(false);
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);
                const [filesData, slidesData, adsData, settingsData] = await Promise.all([
                    getFiles(),
                    getSlides(),
                    getAdSettings(),
                    getGeneralSettings(),
                ]);
                setFiles(filesData);
                setSlides(slidesData);
                setAdSettings(adsData);
                setGeneralSettings(settingsData);
            } catch (err) {
                console.error("Failed to fetch data:", err);
                setError("Could not load necessary data. Please try refreshing the page.");
            } finally {
                setLoading(false);
            }
        };

        if (!isLangModalOpen) {
            fetchData();
        }
    }, [isLangModalOpen]);

    const filteredFiles = files.filter(file =>
        file.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        file.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container mx-auto p-4 max-w-7xl">
            <Header
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                getText={getText}
            />

            {adSettings?.adSlot1 && <AdSlot adCode={adSettings.adSlot1} />}

            <ImageSlider slides={slides} getText={getText} />

            {adSettings?.adSlot2 && <AdSlot adCode={adSettings.adSlot2} />}

            <main className="slide-up animation-delay-400">
                <h2 className="text-3xl font-bold text-white mb-6 border-b-4 border-[#E94560] pb-2">
                    {getText('available_files')}
                </h2>
                {loading ? (
                    <div className="text-center py-12 text-xl text-gray-300">Loading files...</div>
                ) : error ? (
                    <div className="text-center py-12 text-xl text-red-400">{error}</div>
                ) : (
                    <FileGrid
                        files={filteredFiles}
                        timerDuration={generalSettings.timerDuration}
                        getText={getText}
                        showToast={showToast}
                    />
                )}
            </main>
            
            <LanguageModal isOpen={isLangModalOpen} onSelectLanguage={handleSelectLanguage} />

            <Toast message={toastMessage} toastKey={toastKey} />
            
            <footer className="bg-[#16213E] py-6 mt-10 rounded-lg">
                <div className="container mx-auto px-4">
                    {adSettings?.adSlot3 && <AdSlot adCode={adSettings.adSlot3} />}
                    <p className="text-center text-gray-400">&copy; 2025 ＢＡＤＳＨＡＨ. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default App;
