"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import {
    FiSave,
    FiArrowLeft,
    FiPlus,
    FiTrash2,
    FiUser,
    FiCode,
    FiFolder,
    FiMail,
    FiImage,
    FiCheck,
    FiAlertCircle,
    FiUploadCloud,
    FiLink,
} from "react-icons/fi";
import { ProfileData, Project } from "@/lib/types";
import { getProfileFromStorage, saveProfileToStorage } from "@/lib/profile";
import { isAuthenticated } from "@/lib/auth";

type SkillCategory = "frontend" | "backend" | "database" | "tools";

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

function compressImage(file: File, maxWidth = 500, quality = 0.9): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement("canvas");
                let { width, height } = img;

                // Scale down if larger than maxWidth while keeping aspect ratio
                if (width > maxWidth) {
                    height = (height * maxWidth) / width;
                    width = maxWidth;
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext("2d");
                if (!ctx) return reject(new Error("Canvas context failed"));

                // Enable high-quality rendering
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = "high";
                ctx.drawImage(img, 0, 0, width, height);

                // Convert to WebP for best quality/size ratio, fallback to JPEG
                let dataUrl = canvas.toDataURL("image/webp", quality);
                if (dataUrl === "data:,") {
                    dataUrl = canvas.toDataURL("image/jpeg", quality);
                }
                resolve(dataUrl);
            };
            img.onerror = () => reject(new Error("Image load failed"));
            img.src = e.target?.result as string;
        };
        reader.onerror = () => reject(new Error("File read failed"));
        reader.readAsDataURL(file);
    });
}

export default function EditPage() {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [profile, setProfile] = useState<ProfileData | null>(null);
    const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
    const [avatarMode, setAvatarMode] = useState<"upload" | "url">("upload");
    const [isDragging, setIsDragging] = useState(false);
    const [uploadError, setUploadError] = useState("");
    const [newSkill, setNewSkill] = useState<Record<SkillCategory, string>>({
        frontend: "",
        backend: "",
        database: "",
        tools: "",
    });

    useEffect(() => {
        if (!isAuthenticated()) {
            router.push("/");
            return;
        }
        setProfile(getProfileFromStorage());
    }, [router]);

    const updateField = useCallback(
        (field: keyof ProfileData, value: string) => {
            setProfile((prev) => (prev ? { ...prev, [field]: value } : prev));
        },
        []
    );

    const handleFileUpload = useCallback(
        async (file: File) => {
            setUploadError("");

            if (!ACCEPTED_TYPES.includes(file.type)) {
                setUploadError("Chỉ hỗ trợ JPG, PNG, WebP");
                return;
            }

            if (file.size > MAX_FILE_SIZE) {
                setUploadError("Ảnh phải nhỏ hơn 2MB");
                return;
            }

            try {
                const compressed = await compressImage(file, 500, 0.9);
                updateField("avatar", compressed);
            } catch {
                setUploadError("Không thể xử lý ảnh, vui lòng thử lại");
            }
        },
        [updateField]
    );

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault();
            setIsDragging(false);
            const file = e.dataTransfer.files[0];
            if (file) handleFileUpload(file);
        },
        [handleFileUpload]
    );

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const updateContact = useCallback(
        (field: keyof ProfileData["contact"], value: string) => {
            setProfile((prev) =>
                prev
                    ? { ...prev, contact: { ...prev.contact, [field]: value } }
                    : prev
            );
        },
        []
    );

    const addSkill = useCallback(
        (category: SkillCategory) => {
            const value = newSkill[category].trim();
            if (!value || !profile) return;
            if (profile.skills[category].includes(value)) return;

            setProfile({
                ...profile,
                skills: {
                    ...profile.skills,
                    [category]: [...profile.skills[category], value],
                },
            });
            setNewSkill((prev) => ({ ...prev, [category]: "" }));
        },
        [newSkill, profile]
    );

    const removeSkill = useCallback(
        (category: SkillCategory, skill: string) => {
            if (!profile) return;
            setProfile({
                ...profile,
                skills: {
                    ...profile.skills,
                    [category]: profile.skills[category].filter((s) => s !== skill),
                },
            });
        },
        [profile]
    );

    const addProject = useCallback(() => {
        if (!profile) return;
        const newProject: Project = {
            id: Date.now().toString(),
            title: "",
            description: "",
            tech: [],
            link: "",
            demo: "",
        };
        setProfile({
            ...profile,
            projects: [...profile.projects, newProject],
        });
    }, [profile]);

    const updateProject = useCallback(
        (id: string, field: keyof Project, value: string | string[]) => {
            if (!profile) return;
            setProfile({
                ...profile,
                projects: profile.projects.map((p) =>
                    p.id === id ? { ...p, [field]: value } : p
                ),
            });
        },
        [profile]
    );

    const removeProject = useCallback(
        (id: string) => {
            if (!profile) return;
            setProfile({
                ...profile,
                projects: profile.projects.filter((p) => p.id !== id),
            });
        },
        [profile]
    );

    const handleSave = async () => {
        if (!profile) return;
        setSaveStatus("saving");

        try {
            saveProfileToStorage(profile);
            await new Promise((resolve) => setTimeout(resolve, 500));
            setSaveStatus("saved");
            setTimeout(() => {
                router.push("/");
            }, 1000);
        } catch {
            setSaveStatus("error");
        }
    };

    const handleCancel = () => {
        router.push("/");
    };

    if (!profile) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="flex items-center gap-3">
                    <div className="w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                    <span className="text-slate-400">Loading...</span>
                </div>
            </div>
        );
    }

    const skillCategories: { key: SkillCategory; label: string; color: string }[] = [
        { key: "frontend", label: "Frontend", color: "cyan" },
        { key: "backend", label: "Backend", color: "violet" },
        { key: "database", label: "Database", color: "emerald" },
        { key: "tools", label: "Tools & DevOps", color: "amber" },
    ];

    const colorMap: Record<string, { tag: string; input: string; btn: string }> = {
        cyan: {
            tag: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
            input: "focus:border-cyan-500 focus:ring-cyan-500/50",
            btn: "bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30",
        },
        violet: {
            tag: "bg-violet-500/10 text-violet-300 border-violet-500/20",
            input: "focus:border-violet-500 focus:ring-violet-500/50",
            btn: "bg-violet-500/20 text-violet-400 hover:bg-violet-500/30",
        },
        emerald: {
            tag: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
            input: "focus:border-emerald-500 focus:ring-emerald-500/50",
            btn: "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30",
        },
        amber: {
            tag: "bg-amber-500/10 text-amber-300 border-amber-500/20",
            input: "focus:border-amber-500 focus:ring-amber-500/50",
            btn: "bg-amber-500/20 text-amber-400 hover:bg-amber-500/30",
        },
    };

    return (
        <div className="min-h-screen pb-24">
            {/* Top bar */}
            <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/50">
                <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
                    <button
                        onClick={handleCancel}
                        className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span className="text-sm font-medium">Back</span>
                    </button>

                    <h1 className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                        Edit Profile
                    </h1>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleCancel}
                            className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white border border-slate-700 rounded-lg hover:border-slate-600 transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={saveStatus === "saving"}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 disabled:opacity-50 transition-all duration-300 hover:-translate-y-0.5 disabled:hover:translate-y-0"
                        >
                            {saveStatus === "saving" ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    Saving...
                                </>
                            ) : saveStatus === "saved" ? (
                                <>
                                    <FiCheck className="w-4 h-4" />
                                    Saved!
                                </>
                            ) : saveStatus === "error" ? (
                                <>
                                    <FiAlertCircle className="w-4 h-4" />
                                    Error
                                </>
                            ) : (
                                <>
                                    <FiSave className="w-4 h-4" />
                                    Save
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </header>

            <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
                {/* ===== BASIC INFO ===== */}
                <section className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400">
                            <FiUser className="w-4 h-4" />
                        </div>
                        <h2 className="text-lg font-bold text-white">Basic Information</h2>
                    </div>

                    <div className="space-y-5">
                        {/* Avatar */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-3">
                                <FiImage className="inline w-3.5 h-3.5 mr-1.5" />
                                Avatar
                            </label>

                            {/* Mode tabs */}
                            <div className="flex gap-2 mb-3">
                                <button
                                    type="button"
                                    onClick={() => setAvatarMode("upload")}
                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${avatarMode === "upload"
                                            ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                                            : "text-slate-400 border border-slate-700 hover:border-slate-600"
                                        }`}
                                >
                                    <FiUploadCloud className="w-3.5 h-3.5" />
                                    Upload ảnh
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setAvatarMode("url")}
                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${avatarMode === "url"
                                            ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                                            : "text-slate-400 border border-slate-700 hover:border-slate-600"
                                        }`}
                                >
                                    <FiLink className="w-3.5 h-3.5" />
                                    Nhập URL
                                </button>
                            </div>

                            <div className="flex items-start gap-5">
                                {/* Preview */}
                                <div className="flex-shrink-0">
                                    <div className="relative">
                                        <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-40" />
                                        <img
                                            src={profile.avatar}
                                            alt="Avatar preview"
                                            className="relative w-24 h-24 rounded-2xl object-cover border-2 border-slate-700 bg-slate-800"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src =
                                                    "https://i.pravatar.cc/300?img=11";
                                            }}
                                        />
                                    </div>
                                    {profile.avatar.startsWith("data:") && (
                                        <p className="text-[10px] text-slate-500 mt-1.5 text-center">
                                            {Math.round(profile.avatar.length * 0.75 / 1024)}KB
                                        </p>
                                    )}
                                </div>

                                {/* Upload or URL input */}
                                <div className="flex-1">
                                    {avatarMode === "upload" ? (
                                        <>
                                            <input
                                                ref={fileInputRef}
                                                type="file"
                                                accept=".jpg,.jpeg,.png,.webp"
                                                className="hidden"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) handleFileUpload(file);
                                                    e.target.value = "";
                                                }}
                                            />
                                            <div
                                                onDrop={handleDrop}
                                                onDragOver={handleDragOver}
                                                onDragLeave={handleDragLeave}
                                                onClick={() => fileInputRef.current?.click()}
                                                className={`flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-200 ${isDragging
                                                        ? "border-cyan-400 bg-cyan-500/10"
                                                        : "border-slate-700 hover:border-slate-500 bg-slate-900/30"
                                                    }`}
                                            >
                                                <FiUploadCloud
                                                    className={`w-8 h-8 mb-2 transition-colors ${isDragging ? "text-cyan-400" : "text-slate-500"
                                                        }`}
                                                />
                                                <p className="text-sm text-slate-400 text-center">
                                                    <span className="text-cyan-400 font-medium">Click để chọn</span> hoặc kéo thả ảnh vào đây
                                                </p>
                                                <p className="text-xs text-slate-500 mt-1">
                                                    JPG, PNG, WebP • Tối đa 2MB • Nên dùng ảnh vuông
                                                </p>
                                            </div>
                                        </>
                                    ) : (
                                        <div>
                                            <input
                                                type="text"
                                                value={profile.avatar.startsWith("data:") ? "" : profile.avatar}
                                                onChange={(e) => updateField("avatar", e.target.value)}
                                                className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                                placeholder="https://example.com/avatar.jpg"
                                            />
                                            <p className="text-xs text-slate-500 mt-1.5">
                                                Dán link ảnh trực tiếp (JPG, PNG). Nên dùng ảnh có kích thước ≥ 400x400px
                                            </p>
                                        </div>
                                    )}

                                    {/* Error message */}
                                    {uploadError && (
                                        <div className="flex items-center gap-2 mt-2 text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                                            <FiAlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                                            <span>{uploadError}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Name */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Full Name
                            </label>
                            <input
                                type="text"
                                value={profile.name}
                                onChange={(e) => updateField("name", e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                placeholder="Nguyen Van A"
                            />
                        </div>

                        {/* Role */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Role / Title
                            </label>
                            <input
                                type="text"
                                value={profile.role}
                                onChange={(e) => updateField("role", e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                placeholder="Full-stack Web Developer"
                            />
                        </div>

                        {/* About */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                About Me
                            </label>
                            <textarea
                                value={profile.about}
                                onChange={(e) => updateField("about", e.target.value)}
                                rows={4}
                                className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all resize-none"
                                placeholder="Tell about yourself..."
                            />
                        </div>
                    </div>
                </section>

                {/* ===== SKILLS ===== */}
                <section className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400">
                            <FiCode className="w-4 h-4" />
                        </div>
                        <h2 className="text-lg font-bold text-white">
                            Skills & Technologies
                        </h2>
                    </div>

                    <div className="space-y-6">
                        {skillCategories.map((cat) => {
                            const colors = colorMap[cat.color];
                            return (
                                <div key={cat.key}>
                                    <label className="block text-sm font-medium text-slate-300 mb-3">
                                        {cat.label}
                                    </label>

                                    {/* Current skills */}
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {profile.skills[cat.key].map((skill) => (
                                            <span
                                                key={skill}
                                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg border ${colors.tag} group`}
                                            >
                                                {skill}
                                                <button
                                                    onClick={() => removeSkill(cat.key, skill)}
                                                    className="opacity-50 hover:opacity-100 transition-opacity"
                                                    title="Remove skill"
                                                >
                                                    <FiTrash2 className="w-3 h-3" />
                                                </button>
                                            </span>
                                        ))}
                                    </div>

                                    {/* Add new skill */}
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={newSkill[cat.key]}
                                            onChange={(e) =>
                                                setNewSkill((prev) => ({
                                                    ...prev,
                                                    [cat.key]: e.target.value,
                                                }))
                                            }
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") {
                                                    e.preventDefault();
                                                    addSkill(cat.key);
                                                }
                                            }}
                                            className={`flex-1 px-3 py-2 text-sm bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 transition-all ${colors.input}`}
                                            placeholder={`Add ${cat.label.toLowerCase()} skill...`}
                                        />
                                        <button
                                            onClick={() => addSkill(cat.key)}
                                            className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${colors.btn}`}
                                        >
                                            <FiPlus className="w-3.5 h-3.5" />
                                            Add
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* ===== PROJECTS ===== */}
                <section className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400">
                                <FiFolder className="w-4 h-4" />
                            </div>
                            <h2 className="text-lg font-bold text-white">Projects</h2>
                        </div>
                        <button
                            onClick={addProject}
                            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-cyan-400 bg-cyan-500/10 rounded-lg hover:bg-cyan-500/20 transition-colors"
                        >
                            <FiPlus className="w-3.5 h-3.5" />
                            Add Project
                        </button>
                    </div>

                    <div className="space-y-5">
                        {profile.projects.map((project, index) => (
                            <div
                                key={project.id}
                                className="relative bg-slate-900/50 border border-slate-700/50 rounded-xl p-5"
                            >
                                {/* Project number & delete */}
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-mono text-slate-500">
                                        Project #{index + 1}
                                    </span>
                                    <button
                                        onClick={() => removeProject(project.id)}
                                        className="text-slate-500 hover:text-red-400 transition-colors p-1"
                                        title="Remove project"
                                    >
                                        <FiTrash2 className="w-4 h-4" />
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                                            Title
                                        </label>
                                        <input
                                            type="text"
                                            value={project.title}
                                            onChange={(e) =>
                                                updateProject(project.id, "title", e.target.value)
                                            }
                                            className="w-full px-3 py-2 text-sm bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                            placeholder="Project Title"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                                            Technologies (comma separated)
                                        </label>
                                        <input
                                            type="text"
                                            value={project.tech.join(", ")}
                                            onChange={(e) =>
                                                updateProject(
                                                    project.id,
                                                    "tech",
                                                    e.target.value
                                                        .split(",")
                                                        .map((t) => t.trim())
                                                        .filter(Boolean)
                                                )
                                            }
                                            className="w-full px-3 py-2 text-sm bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                            placeholder="React, Node.js, MongoDB"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                                            Description
                                        </label>
                                        <textarea
                                            value={project.description}
                                            onChange={(e) =>
                                                updateProject(
                                                    project.id,
                                                    "description",
                                                    e.target.value
                                                )
                                            }
                                            rows={2}
                                            className="w-full px-3 py-2 text-sm bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all resize-none"
                                            placeholder="Project description..."
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                                            GitHub Link
                                        </label>
                                        <input
                                            type="text"
                                            value={project.link}
                                            onChange={(e) =>
                                                updateProject(project.id, "link", e.target.value)
                                            }
                                            className="w-full px-3 py-2 text-sm bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                            placeholder="https://github.com/..."
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                                            Demo Link
                                        </label>
                                        <input
                                            type="text"
                                            value={project.demo}
                                            onChange={(e) =>
                                                updateProject(project.id, "demo", e.target.value)
                                            }
                                            className="w-full px-3 py-2 text-sm bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                            placeholder="https://demo.vercel.app"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}

                        {profile.projects.length === 0 && (
                            <div className="text-center py-8 text-slate-500">
                                <FiFolder className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                <p className="text-sm">
                                    No projects yet. Click &quot;Add Project&quot; to get started.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                {/* ===== CONTACT ===== */}
                <section className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400">
                            <FiMail className="w-4 h-4" />
                        </div>
                        <h2 className="text-lg font-bold text-white">
                            Contact Information
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                value={profile.contact.email}
                                onChange={(e) => updateContact("email", e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                placeholder="your@email.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                GitHub
                            </label>
                            <input
                                type="text"
                                value={profile.contact.github}
                                onChange={(e) => updateContact("github", e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                placeholder="https://github.com/username"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                LinkedIn
                            </label>
                            <input
                                type="text"
                                value={profile.contact.linkedin}
                                onChange={(e) => updateContact("linkedin", e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                placeholder="https://linkedin.com/in/username"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Website
                            </label>
                            <input
                                type="text"
                                value={profile.contact.website}
                                onChange={(e) => updateContact("website", e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                placeholder="https://myportfolio.dev"
                            />
                        </div>
                    </div>
                </section>
            </div>

            {/* Fixed bottom save bar (mobile) */}
            <div className="fixed bottom-0 left-0 right-0 md:hidden bg-slate-900/90 backdrop-blur-xl border-t border-slate-800/50 p-4 z-50">
                <div className="flex gap-3">
                    <button
                        onClick={handleCancel}
                        className="flex-1 py-2.5 text-sm font-medium text-slate-400 border border-slate-700 rounded-xl hover:border-slate-600 transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={saveStatus === "saving"}
                        className="flex-1 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/20 disabled:opacity-50 transition-all"
                    >
                        {saveStatus === "saving"
                            ? "Saving..."
                            : saveStatus === "saved"
                                ? "✓ Saved!"
                                : "Save Changes"}
                    </button>
                </div>
            </div>
        </div>
    );
}
