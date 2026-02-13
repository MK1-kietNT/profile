"use client";

import { FiHeart, FiCode } from "react-icons/fi";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative py-8 border-t border-slate-800">
            {/* Top gradient line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

            <div className="max-w-4xl mx-auto px-6 text-center">
                <div className="flex items-center justify-center gap-1.5 text-sm text-slate-500">
                    <FiCode className="w-3.5 h-3.5" />
                    <span>Built with</span>
                    <FiHeart className="w-3.5 h-3.5 text-red-400" />
                    <span>using Next.js & Tailwind CSS</span>
                </div>
                <p className="mt-2 text-xs text-slate-600">
                    © {currentYear} All rights reserved.
                </p>
            </div>
        </footer>
    );
}
