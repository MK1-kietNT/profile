"use client";

import { useEffect, useRef, useState } from "react";
import { FiFolder, FiGithub, FiExternalLink } from "react-icons/fi";
import { Project } from "@/lib/types";

interface ProjectsSectionProps {
    projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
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
            id="projects"
            className="py-16 md:py-20"
        >
            <div className="max-w-4xl mx-auto px-6">
                {/* Section heading */}
                <div className="flex items-center gap-3 mb-10">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400">
                        <FiFolder className="w-5 h-5" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                        Featured Projects
                    </h2>
                    <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent" />
                </div>

                {/* Projects grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {projects.map((project, index) => (
                        <div
                            key={project.id}
                            className={`group relative transition-all duration-700 ${isVisible
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-10"
                                }`}
                            style={{ transitionDelay: `${index * 150}ms` }}
                        >
                            {/* Hover glow */}
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />

                            <div className="relative h-full bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-slate-600 transition-all duration-300 flex flex-col">
                                {/* Top accent bar */}
                                <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

                                {/* Project header */}
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <FiFolder className="w-5 h-5 text-cyan-400" />
                                        <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                                            {project.title}
                                        </h3>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {project.link && (
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-slate-400 hover:text-cyan-400 transition-colors p-1"
                                                aria-label="GitHub"
                                            >
                                                <FiGithub className="w-4.5 h-4.5" />
                                            </a>
                                        )}
                                        {project.demo && (
                                            <a
                                                href={project.demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-slate-400 hover:text-cyan-400 transition-colors p-1"
                                                aria-label="Demo"
                                            >
                                                <FiExternalLink className="w-4.5 h-4.5" />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                {/* Description */}
                                <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-1">
                                    {project.description}
                                </p>

                                {/* Tech tags */}
                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="px-2.5 py-1 text-xs font-mono font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-md"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
