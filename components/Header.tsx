"use client";

import { useEffect, useState } from "react";
import { FiGithub, FiExternalLink } from "react-icons/fi";

interface HeaderProps {
    avatar: string;
    name: string;
    role: string;
}

export default function Header({ avatar, name, role }: HeaderProps) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <header className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-20">
            {/* Animated background gradient */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-500/20 rounded-full mix-blend-screen filter blur-3xl animate-blob" />
                <div className="absolute top-0 -right-4 w-72 h-72 bg-cyan-500/20 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000" />
                <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-500/15 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-4000" />
            </div>

            <div
                className={`max-w-4xl mx-auto px-6 text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
            >
                {/* Avatar */}
                <div className="relative inline-block mb-6">
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur opacity-75 animate-pulse-slow" />
                    <img
                        src={avatar}
                        alt={name}
                        className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-slate-800 shadow-2xl"
                    />
                    {/* Online status dot */}
                    <span className="absolute bottom-2 right-2 w-5 h-5 bg-emerald-400 border-3 border-slate-900 rounded-full shadow-lg" />
                </div>

                {/* Name */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent mb-3">
                    {name}
                </h1>

                {/* Role with typing effect look */}
                <div className="flex items-center justify-center gap-2 mb-6">
                    <span className="inline-block w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
                    <p className="text-lg md:text-xl text-cyan-400 font-medium tracking-wide">
                        {role}
                    </p>
                </div>

                {/* CTA buttons */}
                <div className="flex items-center justify-center gap-4 mt-8">
                    <a
                        href="#projects"
                        className="group relative inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 hover:-translate-y-0.5"
                    >
                        <FiExternalLink className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                        View Projects
                    </a>
                    <a
                        href="#contact"
                        className="group inline-flex items-center gap-2 px-6 py-3 border-2 border-slate-600 text-slate-300 font-semibold rounded-xl hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-300 hover:-translate-y-0.5"
                    >
                        <FiGithub className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        Contact Me
                    </a>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 rounded-full border-2 border-slate-600 flex items-start justify-center p-1.5">
                    <div className="w-1.5 h-3 bg-cyan-400 rounded-full animate-scroll-down" />
                </div>
            </div>
        </header>
    );
}
