"use client";

import { FiSettings } from "react-icons/fi";

interface EditButtonProps {
    onClick: () => void;
}

export default function EditButton({ onClick }: EditButtonProps) {
    return (
        <button
            onClick={onClick}
            className="fixed bottom-6 right-6 z-50 group flex items-center justify-center w-12 h-12 bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-full shadow-lg shadow-black/20 hover:border-cyan-500/50 hover:shadow-cyan-500/10 transition-all duration-300 hover:scale-110"
            aria-label="Edit Profile"
            title="Edit Profile"
        >
            <FiSettings className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 group-hover:rotate-90 transition-all duration-500" />
        </button>
    );
}
