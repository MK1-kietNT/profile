"use client";

import { useEffect, useRef, useState } from "react";
import { FiUser } from "react-icons/fi";

interface ProfileSectionProps {
    about: string;
}

export default function ProfileSection({ about }: ProfileSectionProps) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.2 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={ref}
            id="about"
            className={`py-16 md:py-20 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
        >
            <div className="max-w-4xl mx-auto px-6">
                {/* Section heading */}
                <div className="flex items-center gap-3 mb-8">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400">
                        <FiUser className="w-5 h-5" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                        About Me
                    </h2>
                    <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent" />
                </div>

                {/* About card */}
                <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
                    <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 md:p-8">
                        <div className="absolute top-0 left-6 w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-b-full" />
                        <p className="text-base md:text-lg text-slate-300 leading-relaxed">
                            {about}
                        </p>
                        {/* Decorative code lines */}
                        <div className="mt-6 flex items-center gap-2 text-xs text-slate-500 font-mono">
                            <span className="text-cyan-400">const</span>
                            <span className="text-blue-300">passion</span>
                            <span className="text-slate-400">=</span>
                            <span className="text-emerald-400">&quot;Building the future, one line at a time&quot;</span>
                            <span className="text-slate-400">;</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
