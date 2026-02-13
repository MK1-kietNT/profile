"use client";

import { useEffect, useRef, useState } from "react";
import { FiMail, FiGithub, FiLinkedin, FiGlobe, FiSend } from "react-icons/fi";

interface ContactSectionProps {
    contact: {
        email: string;
        github: string;
        linkedin: string;
        website: string;
    };
}

const contactItems = [
    { key: "email" as const, label: "Email", icon: FiMail, prefix: "mailto:" },
    { key: "github" as const, label: "GitHub", icon: FiGithub, prefix: "" },
    { key: "linkedin" as const, label: "LinkedIn", icon: FiLinkedin, prefix: "" },
    { key: "website" as const, label: "Website", icon: FiGlobe, prefix: "" },
];

export default function ContactSection({ contact }: ContactSectionProps) {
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
            id="contact"
            className="py-16 md:py-20"
        >
            <div className="max-w-4xl mx-auto px-6">
                {/* Section heading */}
                <div className="flex items-center gap-3 mb-10">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400">
                        <FiSend className="w-5 h-5" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                        Get In Touch
                    </h2>
                    <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent" />
                </div>

                {/* Contact description */}
                <div
                    className={`text-center mb-10 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                        }`}
                >
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                        I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!
                    </p>
                </div>

                {/* Contact cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {contactItems.map((item, index) => {
                        const Icon = item.icon;
                        const value = contact[item.key];
                        if (!value) return null;

                        const href =
                            item.key === "email" ? `${item.prefix}${value}` : value;
                        const displayValue =
                            item.key === "email"
                                ? value
                                : value.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

                        return (
                            <a
                                key={item.key}
                                href={href}
                                target={item.key === "email" ? undefined : "_blank"}
                                rel={item.key === "email" ? undefined : "noopener noreferrer"}
                                className={`group relative transition-all duration-700 ${isVisible
                                        ? "opacity-100 translate-y-0"
                                        : "opacity-0 translate-y-10"
                                    }`}
                                style={{ transitionDelay: `${index * 100}ms` }}
                            >
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
                                <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5 hover:border-cyan-500/30 transition-all duration-300 text-center">
                                    <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 rounded-xl bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 group-hover:scale-110 transition-all duration-300">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-sm font-semibold text-white mb-1">
                                        {item.label}
                                    </h3>
                                    <p className="text-xs text-slate-400 group-hover:text-cyan-300 transition-colors truncate">
                                        {displayValue}
                                    </p>
                                </div>
                            </a>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
