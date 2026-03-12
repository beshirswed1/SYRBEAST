"use client";

import { useRef, useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { motion } from "framer-motion";
import MediaCard from "./MediaCard";

interface Item {
    id: number; title?: string; name?: string;
    poster_path: string | null; vote_average: number;
    release_date?: string; first_air_date?: string; media_type?: string;
}

interface Props { title: React.ReactNode; items: Item[]; mediaType?: "movie" | "tv"; autoPlay?: boolean }

export default function MediaRow({ title, items, mediaType, autoPlay = true }: Props) {
    const rowRef = useRef<HTMLDivElement>(null);
    const [isDrag, setIsDrag] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    // Auto Play Logic
    useEffect(() => {
        if (!autoPlay || isHovered || isDrag) return;

        const interval = setInterval(() => {
            if (rowRef.current) {
                const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;

                // If it reaches the end in RTL, scrollLeft approaches 0 or negative depending on browser.
                // We'll just consistently scroll leftwards until we hit the end then jump back.

                rowRef.current.scrollBy({ left: -clientWidth * 0.75, behavior: "smooth" });

                // Simple rewind check: if scrolled totally left, go back to start.
                // RTL standard in modern browsers (like Chrome) uses negative scrollLeft for scrolling left.
                if (Math.abs(scrollLeft) >= scrollWidth - clientWidth - 10) {
                    rowRef.current.scrollTo({ left: 0, behavior: "smooth" });
                }
            }
        }, 4000);

        return () => clearInterval(interval);
    }, [autoPlay, isHovered, isDrag]);

    const slide = (dir: number) => {
        if (!rowRef.current) return;
        const { clientWidth } = rowRef.current;
        rowRef.current.scrollBy({ left: dir * clientWidth * 0.75, behavior: "smooth" });
    };

    const onMouseDown = (e: React.MouseEvent) => {
        setIsDrag(true);
        setStartX(e.pageX - (rowRef.current?.offsetLeft || 0));
        setScrollLeft(rowRef.current?.scrollLeft || 0);
    };

    const onMouseMove = (e: React.MouseEvent) => {
        if (!isDrag || !rowRef.current) return;
        e.preventDefault();
        const x = e.pageX - (rowRef.current.offsetLeft || 0);
        const walk = (x - startX) * 2; // scroll speed multiplier
        rowRef.current.scrollLeft = scrollLeft - walk;
    };

    const stopDrag = () => setIsDrag(false);

    if (!items?.length) return null;

    return (
        <section className="py-10 first:pt-4">
            <div className="page-container mb-6 flex items-center justify-between">
                <h2 className="section-title text-2xl lg:text-3xl tracking-tight">{title}</h2>
                <div className="flex gap-2.5">
                    <button
                        onClick={() => slide(1)}
                        className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 flex items-center justify-center backdrop-blur-md shadow-lg"
                        aria-label="تصفح لليمين"
                    >
                        <FiChevronRight size={20} />
                    </button>
                    <button
                        onClick={() => slide(-1)}
                        className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 flex items-center justify-center backdrop-blur-md shadow-lg"
                        aria-label="تصفح لليسار"
                    >
                        <FiChevronLeft size={20} />
                    </button>
                </div>
            </div>

            <div
                className="relative group/row overflow-hidden"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <motion.div
                    ref={rowRef}
                    onMouseDown={onMouseDown}
                    onMouseMove={onMouseMove}
                    onMouseUp={stopDrag}
                    onMouseLeave={stopDrag}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="flex gap-5 overflow-x-auto hide-scrollbar px-5 sm:px-8 lg:px-12 pb-6 snap-x snap-mandatory cursor-grab active:cursor-grabbing select-none"
                >
                    {items.map((item, i) => {
                        const type = (item.media_type as "movie" | "tv") || mediaType || "movie";
                        const name = item.title || item.name || "";
                        const date = item.release_date || item.first_air_date || "";
                        return (
                            <div
                                key={item.id}
                                className="flex-shrink-0 w-[140px] sm:w-[175px] lg:w-[205px] snap-start"
                            >
                                <MediaCard
                                    id={item.id}
                                    title={name}
                                    poster={item.poster_path}
                                    rating={item.vote_average}
                                    year={date ? new Date(date).getFullYear().toString() : ""}
                                    mediaType={type}
                                    index={i}
                                />
                            </div>
                        );
                    })}
                </motion.div>

                {/* Edge Shadows for better focus */}
                <div className="absolute top-0 right-0 h-full w-20 pointer-events-none bg-gradient-to-l from-bg-dark to-transparent hidden lg:block" />
                <div className="absolute top-0 left-0 h-full w-20 pointer-events-none bg-gradient-to-r from-bg-dark to-transparent hidden lg:block" />
            </div>
        </section>
    );
}
