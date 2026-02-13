import { ProfileData } from "./types";
import defaultProfile from "@/data/profile.json";

const PROFILE_STORAGE_KEY = "it-profile-data";

export function getProfileFromStorage(): ProfileData {
    if (typeof window === "undefined") return defaultProfile as ProfileData;

    try {
        const stored = localStorage.getItem(PROFILE_STORAGE_KEY);
        if (stored) {
            return JSON.parse(stored) as ProfileData;
        }
    } catch {
        console.error("Failed to parse stored profile data");
    }

    return defaultProfile as ProfileData;
}

export function saveProfileToStorage(data: ProfileData): void {
    if (typeof window === "undefined") return;

    try {
        localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(data));
    } catch {
        console.error("Failed to save profile data");
    }
}

export function resetProfile(): void {
    if (typeof window === "undefined") return;
    localStorage.removeItem(PROFILE_STORAGE_KEY);
}
