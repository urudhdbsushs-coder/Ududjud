
import React, { useEffect, useRef } from 'react';

interface AdSlotProps {
    adCode: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({ adCode }) => {
    const adContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (adContainerRef.current) {
            adContainerRef.current.innerHTML = adCode;
            const scripts = Array.from(adContainerRef.current.getElementsByTagName('script'));
            // Fix: Explicitly type `oldScript` to resolve downstream type inference errors.
            scripts.forEach((oldScript: HTMLScriptElement) => {
                const newScript = document.createElement('script');
                Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
                newScript.appendChild(document.createTextNode(oldScript.innerHTML));
                oldScript.parentNode?.replaceChild(newScript, oldScript);
            });
        }
    }, [adCode]);

    return <div ref={adContainerRef} className="my-6 flex justify-center min-h-[50px]"></div>;
};
