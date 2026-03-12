"use client";

import { useState } from "react";
import { FiArrowRight, FiMaximize, FiInfo, FiActivity } from "react-icons/fi";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
    src: string;
    title: string;
    backHref: string;
}

export default function VideoPlayer({ src, title, backHref }: Props) {
    const [loading, setLoading] = useState(true);

    const toggleFullscreen = () => {
        const el = document.documentElement;
        if (!document.fullscreenElement) el.requestFullscreen?.();
        else document.exitFullscreen?.();
    };

    return (
        <div
            className="min-h-screen bg-bg-dark flex flex-col font-cairo overflow-hidden"
            dir="rtl"
        >
            {/* Dynamic Header */}
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="flex items-center justify-between px-6 py-4 bg-bg-surface/80 backdrop-blur-xl border-b border-white/5 z-30 shadow-2xl"
            >
                <Link
                    href={backHref}
                    className="btn-ghost px-5 py-2.5 rounded-2xl group text-sm flex items-center gap-3"
                >
                    <FiArrowRight
                        size={18}
                        className="group-hover:-translate-x-1 transition-transform"
                    />
                    <span className="hidden sm:inline font-bold">العودة للتفاصيل</span>
                </Link>

                <div className="flex flex-col items-center max-w-[50%] overflow-hidden">
                    <h1 className="text-sm sm:text-base font-extrabold text-white truncate w-full text-center tracking-tight">
                        {title}
                    </h1>
                    <div className="flex items-center gap-2 mt-0.5">
                        <FiActivity size={12} className="text-primary animate-pulse" />
                        <span className="text-[10px] uppercase font-bold text-text-dim tracking-widest">
                            Streaming Server: 104-FAST
                        </span>
                    </div>
                </div>

                <button
                    onClick={toggleFullscreen}
                    className="w-11 h-11 rounded-2xl bg-bg-elevated border border-white/5 flex items-center justify-center text-text-secondary hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 shadow-lg group"
                    aria-label="ملء الشاشة"
                >
                    <FiMaximize
                        size={18}
                        className="group-hover:scale-110 transition-transform"
                    />
                </button>
            </motion.div>

            {/* High-Fidelity Player Container */}
            <div className="flex-1 relative bg-black flex items-center justify-center p-0 lg:p-4">
                <AnimatePresence>
                    {loading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex items-center justify-center z-20 bg-bg-dark/80 backdrop-blur-xl"
                        >
                            <div className="flex flex-col items-center gap-6">
                                <div className="relative w-16 h-16">
                                    <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
                                    <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-4 h-4 rounded-full bg-primary animate-ping" />
                                    </div>
                                </div>
                                <div className="text-center space-y-2">
                                    <p className="text-white text-lg font-extrabold tracking-widest animate-pulse uppercase">
                                        جاري تجهيز السيرفر الرئيسي…
                                    </p>
                                    <p className="text-text-dim text-xs font-bold uppercase tracking-[3px]">
                                        Please stay on this page
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <iframe
                    src={src}
                    title={title}
                    className="w-full h-full lg:rounded-3xl shadow-[0_0_100px_rgba(0,0,0,0.8)] border border-white/5 absolute inset-0 lg:static"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    onLoad={() => setLoading(false)}
                    style={{ border: 0 }}
                />
            </div>

            {/* Bottom Info bar for player context */}
            <div className="hidden lg:flex items-center justify-between px-10 py-4 bg-bg-main border-t border-white/5">
                <p className="text-[10px] text-text-dim uppercase font-extrabold tracking-widest flex items-center gap-4">
                    <span>BITRATE: 8.5 MBPS</span>
                    <span>FORMAT: 1080P HEVC</span>
                    <span>LATENCY: 45MS</span>
                </p>
                <div className="flex items-center gap-2 text-text-dim">
                    <FiInfo size={12} />
                    <span className="text-[10px] font-bold">
                        إذا واجهت مشكلة، جرب تحديث الصفحة
                    </span>
                </div>
            </div>
        </div>
    );
}
