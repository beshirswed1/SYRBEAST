"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiPlay, FiInfo, FiStar, FiChevronRight, FiChevronLeft } from "react-icons/fi";
import { img } from "@/lib/tmdb";
import { AnimatePresence, motion } from "framer-motion";

interface HeroItem {
    id: number;
    title: string;
    overview: string;
    backdrop: string | null;
    rating: number;
    year: string;
    mediaType: "movie" | "tv";
}

interface Props {
    items: HeroItem[];
}

export default function Hero({ items }: Props) {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto play carousel
    useEffect(() => {
        if (!items || items.length === 0) return;

        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
        }, 6000); // 6 seconds per slide

        return () => clearInterval(interval);
    }, [items]);

    if (!items || items.length === 0) return null;

    const currentItem = items[currentIndex];

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % items.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
    };

    return (
        <section className="relative w-full h-[85vh] min-h-[550px] max-h-[850px] overflow-hidden group">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentItem.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0"
                >
                    <Image
                        src={img(currentItem.backdrop, "original")}
                        alt={currentItem.title}
                        fill
                        priority
                        className="object-cover object-top"
                        sizes="100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-l from-bg-dark via-bg-dark/80 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-bg-dark to-transparent" />
                </motion.div>
            </AnimatePresence>

            <div className="relative z-10 h-full page-container flex items-end pb-24 sm:items-center sm:pb-0">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentItem.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="max-w-xl"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/20 border border-primary/30 mb-5 backdrop-blur-sm">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(230,57,70,0.8)]" />
                            <span className="text-[11px] font-bold text-white tracking-wider">
                                {currentItem.mediaType === "tv" ? "مسلسل رائج الآن" : "فيلم رائج الآن"}
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-[1.1] mb-4 text-white drop-shadow-2xl">
                            {currentItem.title}
                        </h1>

                        <div className="flex items-center gap-3 mb-4 text-sm font-semibold">
                            <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gold/20 border border-gold/30 text-gold shadow-[0_0_15px_rgba(255,215,0,0.15)]">
                                <FiStar size={14} className="fill-gold" /> {currentItem.rating.toFixed(1)}
                            </span>
                            <span className="text-white/80 bg-white/10 px-3 py-1 rounded-lg border border-white/10 backdrop-blur-md">
                                {currentItem.year}
                            </span>
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <span className="text-white/80 uppercase tracking-wider text-xs bg-bg-elevated/50 px-3 py-1 rounded-lg border border-white/5">
                                {currentItem.mediaType === "tv" ? "مسلسل" : "فيلم"}
                            </span>
                        </div>

                        <p className="text-white/70 text-sm sm:text-base leading-relaxed line-clamp-3 mb-8 max-w-lg drop-shadow-md">
                            {currentItem.overview}
                        </p>

                        <div className="flex flex-wrap items-center gap-4">
                            <Link
                                href={`/${currentItem.mediaType}/${currentItem.id}${currentItem.mediaType === "tv" ? "?season=1&episode=1" : ""}`}
                                className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-3.5 rounded-xl font-bold transition-all duration-300 shadow-[0_0_30px_rgba(230,57,70,0.3)] hover:shadow-[0_0_40px_rgba(230,57,70,0.5)] hover:-translate-y-1"
                            >
                                <FiPlay size={20} className="fill-current" /> <span>شاهد الآن</span>
                            </Link>
                            <Link
                                href={`/${currentItem.mediaType}/${currentItem.id}`}
                                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-3.5 rounded-xl font-bold transition-all duration-300 backdrop-blur-md hover:-translate-y-1"
                            >
                                <FiInfo size={20} /> <span>التفاصيل</span>
                            </Link>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation Arrows */}
            <button
                onClick={prevSlide}
                className="absolute right-4 sm:right-10 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 border border-white/10 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary hover:border-primary hover:scale-110 z-20 backdrop-blur-md"
                aria-label="السابق"
            >
                <FiChevronRight size={24} />
            </button>

            <button
                onClick={nextSlide}
                className="absolute left-4 sm:left-10 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 border border-white/10 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary hover:border-primary hover:scale-110 z-20 backdrop-blur-md"
                aria-label="التالي"
            >
                <FiChevronLeft size={24} />
            </button>

            {/* Pagination Indicators */}
            <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2 z-20">
                {items.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`transition-all duration-500 rounded-full ${index === currentIndex
                                ? "w-8 h-2 bg-primary shadow-[0_0_10px_rgba(230,57,70,0.8)]"
                                : "w-2 h-2 bg-white/30 hover:bg-white/60"
                            }`}
                        aria-label={`الذهاب للشريحة ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}
