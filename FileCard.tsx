
import React, { useState, useEffect, useMemo } from 'react';
import type { FileData } from '../types';

interface FileCardProps {
    file: FileData;
    timerDuration: number;
    getText: (key: string, params?: Record<string, string | number>) => string;
    showToast: (message: string) => void;
}

type ButtonState = 'LOCKED' | 'UNLOCKED' | 'LOADING_AD' | 'WAITING';

export const FileCard: React.FC<FileCardProps> = ({ file, timerDuration, getText, showToast }) => {
    const requiredCount = useMemo(() => file.requiredAds || 10, [file.requiredAds]);
    const [adCount, setAdCount] = useState<number>(() => parseInt(localStorage.getItem(`adCount_${file.id}`) || '0'));
    const [buttonState, setButtonState] = useState<ButtonState>('LOCKED');
    const [countdown, setCountdown] = useState(timerDuration);
    
    useEffect(() => {
        if (adCount >= requiredCount) {
            setButtonState('UNLOCKED');
        } else {
            setButtonState('LOCKED');
        }
    }, [adCount, requiredCount]);

    useEffect(() => {
        // Fix: Changed NodeJS.Timeout to a browser-compatible type.
        let timer: ReturnType<typeof setInterval>;
        if (buttonState === 'WAITING' && countdown > 0) {
            timer = setInterval(() => {
                setCountdown(prev => prev - 1);
            }, 1000);
        } else if (buttonState === 'WAITING' && countdown <= 0) {
            setButtonState('LOCKED');
        }
        return () => clearInterval(timer);
    }, [buttonState, countdown]);

    const handleUnlockProcess = async () => {
        if (buttonState !== 'LOCKED') return;

        setButtonState('LOADING_AD');
        try {
            await window.showAdexora();
            const newAdCount = adCount + 1;
            setAdCount(newAdCount);
            localStorage.setItem(`adCount_${file.id}`, String(newAdCount));

            if (newAdCount >= requiredCount) {
                showToast(getText('toast_unlocked'));
                setButtonState('UNLOCKED');
            } else {
                showToast(getText('toast_progress', { adCount: newAdCount, requiredCount }));
                setCountdown(timerDuration);
                setButtonState('WAITING');
            }
        } catch (err) {
            console.error("Ad error:", err);
            showToast(getText('toast_ad_error'));
            setButtonState('LOCKED');
        }
    };

    const handleButtonClick = () => {
        if (buttonState === 'UNLOCKED') {
            showToast(getText('toast_download_starting'));
            window.open(file.downloadUrl, '_blank');
        } else {
            handleUnlockProcess();
        }
    };

    const getButtonContent = () => {
        switch (buttonState) {
            case 'UNLOCKED':
                return { text: getText('download_now_button'), icon: 'fa-download', color: 'from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 shadow-green-500/30' };
            case 'LOADING_AD':
                return { text: getText('loading_ad'), icon: 'fa-spinner fa-spin', color: 'from-gray-500 to-gray-600 cursor-not-allowed' };
            case 'WAITING':
                return { text: getText('verifying_button', { countdown }), icon: 'fa-hourglass-half', color: 'from-gray-500 to-gray-600 cursor-not-allowed' };
            case 'LOCKED':
            default:
                return { text: getText('unlock_button', { adCount, requiredCount }), icon: 'fa-lock', color: 'from-[#E94560] to-[#c7344d] hover:from-[#c7344d] hover:to-[#E94560] shadow-[#E94560]/30' };
        }
    };
    
    const { text, icon, color } = getButtonContent();

    return (
        <div className="bg-[#16213E] rounded-xl shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 hover:shadow-2xl hover:shadow-[#1A1A2E]">
            <img 
                src={file.thumbnailUrl} 
                alt={file.title} 
                className="w-full aspect-video object-cover" 
                onError={(e) => { e.currentTarget.src = 'https://picsum.photos/400/225'; e.currentTarget.onerror = null; }}
            />
            <div className="p-4">
                <h3 className="text-lg font-bold text-white truncate" title={file.title}>{file.title}</h3>
                <p className="text-gray-300 text-sm mt-1 h-10 overflow-hidden">{file.description}</p>
                <button
                    onClick={handleButtonClick}
                    disabled={buttonState === 'LOADING_AD' || buttonState === 'WAITING'}
                    className={`w-full mt-4 py-2.5 px-4 rounded-lg text-white font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 bg-gradient-to-r ${color}`}
                >
                    <i className={`fas ${icon}`}></i>
                    <span>{text}</span>
                </button>
            </div>
        </div>
    );
};
