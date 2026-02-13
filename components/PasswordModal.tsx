"use client";

import { useState } from "react";
import { FiLock, FiX, FiAlertCircle } from "react-icons/fi";

interface PasswordModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export default function PasswordModal({
    isOpen,
    onClose,
    onSuccess,
}: PasswordModalProps) {
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await fetch("/api/auth", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ password }),
            });

            const data = await res.json();

            if (data.success) {
                setPassword("");
                onSuccess();
            } else {
                setError(data.message || "Mật khẩu không chính xác");
            }
        } catch {
            setError("Đã xảy ra lỗi, vui lòng thử lại");
        } finally {
            setLoading(false);
        }
    };

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose();
            setPassword("");
            setError("");
        }
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
            onClick={handleBackdropClick}
        >
            <div className="relative w-full max-w-sm mx-4 animate-scale-in">
                {/* Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-2xl blur-lg" />

                <div className="relative bg-slate-900 border border-slate-700/50 rounded-2xl p-6 shadow-2xl">
                    {/* Close button */}
                    <button
                        onClick={() => {
                            onClose();
                            setPassword("");
                            setError("");
                        }}
                        className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>

                    {/* Lock icon */}
                    <div className="flex items-center justify-center w-14 h-14 mx-auto mb-4 rounded-2xl bg-cyan-500/10 text-cyan-400">
                        <FiLock className="w-7 h-7" />
                    </div>

                    <h3 className="text-xl font-bold text-white text-center mb-2">
                        Admin Access
                    </h3>
                    <p className="text-sm text-slate-400 text-center mb-6">
                        Nhập mật khẩu để chỉnh sửa profile
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div className="relative mb-4">
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    setError("");
                                }}
                                placeholder="Nhập mật khẩu..."
                                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                                autoFocus
                            />
                        </div>

                        {/* Error message */}
                        {error && (
                            <div className="flex items-center gap-2 mb-4 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                                <FiAlertCircle className="w-4 h-4 flex-shrink-0" />
                                <span>{error}</span>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading || !password}
                            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:-translate-y-0.5 disabled:hover:translate-y-0"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg
                                        className="animate-spin h-4 w-4"
                                        viewBox="0 0 24 24"
                                    >
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                            fill="none"
                                        />
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                                        />
                                    </svg>
                                    Đang xác thực...
                                </span>
                            ) : (
                                "Xác nhận"
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
