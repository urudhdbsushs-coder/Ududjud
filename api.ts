
import { collection, getDocs, doc, getDoc, query, orderBy } from "firebase/firestore";
import { db } from './firebase';
import type { FileData, SlideData, AdSettings, GeneralSettings } from '../types';

export async function getFiles(): Promise<FileData[]> {
    const q = query(collection(db, "files"), orderBy("createdAt", "desc"));
    const filesSnapshot = await getDocs(q);
    if (filesSnapshot.empty) {
        return [];
    }
    return filesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FileData));
}

export async function getSlides(): Promise<SlideData[]> {
    const q = query(collection(db, "sliders"), orderBy("createdAt", "desc"));
    const sliderSnapshot = await getDocs(q);
    if (sliderSnapshot.empty) {
        return [];
    }
    return sliderSnapshot.docs.map(doc => doc.data() as SlideData);
}

export async function getAdSettings(): Promise<AdSettings> {
    const docRef = doc(db, "settings", "ads");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return docSnap.data() as AdSettings;
    }
    return { adSlot1: '', adSlot2: '', adSlot3: '' };
}

export async function getGeneralSettings(): Promise<GeneralSettings> {
    const docRef = doc(db, "settings", "general");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return docSnap.data() as GeneralSettings;
    }
    return { timerDuration: 10 };
}
