
import React, { useState, useEffect, useCallback } from 'react';
import type { SlideData } from '../types';

interface ImageSliderProps {
    slides: SlideData[];
    getText: (key: string) => string;
}

export const ImageSlider: React.FC<ImageSliderProps> = ({ slides, getText }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slideCount = slides.length;

    const goToSlide = useCallback((slideIndex: number) => {
        setCurrentSlide((slideIndex + slideCount) % slideCount);
    }, [slideCount]);

    useEffect(() => {
        if (slideCount > 1) {
            const timer = setInterval(() => {
                goToSlide(currentSlide + 1);
            }, 3000);
            return () => clearInterval(timer);
        }
    }, [currentSlide, slideCount, goToSlide]);

    if (slideCount === 0) {
        return (
            <div className="relative w-full h-48 md:h-80 bg-[#16213E] rounded-xl shadow-lg mb-10 flex items-center justify-center slide-up animation-delay-200">
                <p className="text-gray-400">{getText('no_slides')}</p>
            </div>
        );
    }
    
    return (
        <div className="relative overflow-hidden w-full h-48 md:h-80 bg-[#16213E] rounded-xl shadow-lg mb-10 slide-up animation-delay-200">
            <div
                className="flex transition-transform duration-500 ease-in-out h-full"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
                {slides.map((slide, index) => {
                    const image = <img src={slide.imageUrl} className="w-full h-full object-cover" alt={`Slide ${index + 1}`} onError={(e) => { e.currentTarget.src = 'https://picsum.photos/1280/400'; e.currentTarget.onerror = null; }} />;
                    return (
                        <div key={index} className="min-w-full box-sizing-border">
                            {slide.linkUrl ? (
                                <a href={slide.linkUrl} target="_blank" rel="noopener noreferrer">{image}</a>
                            ) : (
                                image
                            )}
                        </div>
                    );
                })}
            </div>

            {slideCount > 1 && (
                <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-2">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`w-2.5 h-2.5 rounded-full transition-colors ${
                                currentSlide === index ? 'bg-[#E94560]' : 'bg-white/50'
                            }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};
