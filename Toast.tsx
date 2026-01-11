
import React, { useState, useEffect } from 'react';

interface ToastProps {
    message: string;
    toastKey: number;
}

export const Toast: React.FC<ToastProps> = ({ message, toastKey }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (message) {
            setVisible(true);
            const timer = setTimeout(() => {
                setVisible(false);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [message, toastKey]);

    return (
        <div 
            className={`fixed bottom-5 right-5 bg-[#16213E] text-white py-3 px-5 rounded-lg shadow-2xl transition-all duration-500 border border-gray-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
        >
            <p>{message}</p>
        </div>
    );
};
