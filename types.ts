
import type { Timestamp } from 'firebase/firestore';

export interface FileData {
    id: string;
    title: string;
    description: string;
    thumbnailUrl: string;
    downloadUrl: string;
    requiredAds: number;
    createdAt?: Timestamp;
}

export interface SlideData {
    imageUrl: string;
    linkUrl?: string;
    createdAt?: Timestamp;
}

export interface AdSettings {
    adSlot1: string;
    adSlot2: string;
    adSlot3: string;
}

export interface GeneralSettings {
    timerDuration: number;
}
