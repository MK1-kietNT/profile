"use client";

import { useEffect, useRef, useState } from "react";
import { FiCode, FiServer, FiDatabase, FiTool } from "react-icons/fi";

interface SkillsSectionProps {
    skills: {
        frontend: string[];
        backend: string[];
        database: string[];
        tools: string[];
    };
}

const categoryConfig = [
    {
        key: "frontend" as const,
        label: "Frontend",
        icon: FiCode,
        gradient: "from-cyan-400 to-blue-500",
        bgGlow: "bg-cyan-500/10",
        textColor: "text-cyan-400",
        tagBg: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
    },
    {
        key: "backend" as const,
        label: "Backend",
        icon: FiServer,
        gradient: "from-violet-400 to-purple-500",
        bgGlow: "bg-violet-500/10",
        textColor: "text-violet-400",
        tagBg: "bg-violet-500/10 text-violet-300 border-violet-500/20",
    },
    {
        key: "database" as const,
        label: "Database",
        icon: FiDatabase,
        gradient: "from-emerald-400 to-green-500",
        bgGlow: "bg-emerald-500/10",
        textColor: "text-emerald-400",
        tagBg: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    },
    {
        key: "tools" as const,
        label: "Tools & DevOps",
        icon: FiTool,
        gradient: "from-amber-400 to-orange-500",
        bgGlow: "bg-amber-500/10",
        textColor: "text-amber-400",
        tagBg: "bg-amber-500/10 text-amber-300 border-amber-500/20",
    },
];

export default function SkillsSection({ skills }: SkillsSectionProps) {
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
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={ref}
            id="skills"
            className="py-16 md:py-20"
        >
            <div className="max-w-4xl mx-auto px-6">
                {/* Section heading */}
                <div className="flex items-center gap-3 mb-10">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400">
                        <FiCode className="w-5 h-5" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                        Skills & Technologies
                    </h2>
                    <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent" />
                </div>

                {/* Skills grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {categoryConfig.map((cat, catIndex) => {
                        const Icon = cat.icon;
                        const items = skills[cat.key] || [];
                        return (
                            <div
                                key={cat.key}
                                className={`group relative transition-all duration-700 ${isVisible
                                        ? "opacity-100 translate-y-0"
                                        : "opacity-0 translate-y-10"
                                    }`}
                                style={{ transitionDelay: `${catIndex * 150}ms` }}
                            >
                                {/* Hover glow */}
                                <div
                                    className={`absolute -inset-0.5 bg-gradient-to-r ${cat.gradient} rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500`}
                                />
                                <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5 hover:border-slate-600 transition-colors duration-300">
                                    {/* Category header */}
                                    <div className="flex items-center gap-3 mb-4">
                                        <div
                                            className={`flex items-center justify-center w-9 h-9 rounded-lg ${cat.bgGlow} ${cat.textColor}`}
                                        >
                                            <Icon className="w-4.5 h-4.5" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-white">
                                            {cat.label}
                                        </h3>
                                        <span className="ml-auto text-xs text-slate-500 font-mono">
                                            {items.length} skills
                                        </span>
                                    </div>

                                    {/* Skill tags */}
                                    <div className="flex flex-wrap gap-2">
                                        {items.map((skill, idx) => (
                                            <span
                                                key={skill}
                                                className={`inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-lg border ${cat.tagBg} transition-all duration-300 hover:scale-105 hover:shadow-lg`}
                                                style={{
                                                    animationDelay: `${catIndex * 150 + idx * 50}ms`,
                                                }}
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
