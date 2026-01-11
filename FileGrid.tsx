
import React from 'react';
import { FileCard } from './FileCard';
import type { FileData } from '../types';

interface FileGridProps {
    files: FileData[];
    timerDuration: number;
    getText: (key: string, params?: Record<string, string | number>) => string;
    showToast: (message: string) => void;
}

export const FileGrid: React.FC<FileGridProps> = ({ files, timerDuration, getText, showToast }) => {
    if (files.length === 0) {
        return (
            <div className="text-center py-12">
                <i className="fas fa-file-excel text-5xl text-gray-500 mb-4"></i>
                <p className="text-xl text-gray-400">{getText('no_results_text')}</p>
            </div>
        );
    }
    
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {files.map(file => (
                <FileCard
                    key={file.id}
                    file={file}
                    timerDuration={timerDuration}
                    getText={getText}
                    showToast={showToast}
                />
            ))}
        </div>
    );
};
