"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Genre } from "@/lib/tmdb";
import {
    FiFilter,
    FiChevronLeft,
    FiChevronRight,
    FiClock,
    FiStar,
    FiTrendingUp,
    FiX,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

/* ─── Props ─── */
interface Props {
    genres: Genre[];
}

/* ─── Sort Options ─── */
const SORT_OPTIONS = [
    { id: "trending", label: "الأكثر رواجاً", icon: FiTrendingUp },
    { id: "newest", label: "الأحدث", icon: FiClock },
    { id: "top_rated", label: "الأعلى تقييماً", icon: FiStar },
] as const;

/* ─── Component ─── */
export default function FilterBar({ genres }: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    // Filter out romance (id: 10749)
    const validGenres = genres.filter(g => g.id !== 10749);

    // Read current state from URL (single source of truth)
    const currentGenre = searchParams.get("genre") || "";
    const currentSort = searchParams.get("sort") || "trending";

    // Scroll state for the genre chips
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollStart, setCanScrollStart] = useState(false);
    const [canScrollEnd, setCanScrollEnd] = useState(false);

    // Count active filters for badge
    const activeCount =
        (currentGenre ? 1 : 0) + (currentSort !== "trending" ? 1 : 0);

    /* ─── Navigation Helper ─── */
    const updateFilter = useCallback(
        (key: string, value: string) => {
            const params = new URLSearchParams(searchParams.toString());
            if (value) {
                params.set(key, value);
            } else {
                params.delete(key);
            }
            // Reset to page 1 whenever filter changes
            params.delete("page");
            router.push(`${pathname}?${params.toString()}`);
        },
        [router, searchParams, pathname]
    );

    const clearAllFilters = useCallback(() => {
        router.push(pathname);
    }, [router, pathname]);

    const checkScrollRef = useRef(() => {
        const el = scrollRef.current;
        if (!el) return;
        const { scrollWidth, clientWidth, scrollLeft } = el;
        const maxScroll = scrollWidth - clientWidth;
        if (maxScroll <= 0) {
            setCanScrollStart(false);
            setCanScrollEnd(false);
            return;
        }
        const absScroll = Math.abs(scrollLeft);
        setCanScrollStart(absScroll > 5);
        setCanScrollEnd(absScroll < maxScroll - 5);
    });

    useEffect(() => {
        const doCheck = () => checkScrollRef.current();
        const timer = setTimeout(doCheck, 150);
        window.addEventListener("resize", doCheck);
        return () => {
            clearTimeout(timer);
            window.removeEventListener("resize", doCheck);
        };
    }, [genres]);

    const slide = (dir: "start" | "end") => {
        if (!scrollRef.current) return;
        // In RTL, "start" means scrolling right (positive), "end" means left (negative)
        const amount = dir === "end" ? -350 : 350;
        scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    };

    /* ─── Render ─── */
    return (
        <div className="mb-10 space-y-5">
            {/* ─── Top Row: Title + Sort + Clear ─── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Title */}
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary ring-1 ring-primary/20 relative overflow-hidden group/icon">
                        <div className="absolute inset-0 bg-primary/20 translate-y-full group-hover/icon:translate-y-0 transition-transform duration-500" />
                        <FiFilter size={18} className="relative z-10" />
                    </div>
                    <div>
                        <h4 className="text-sm sm:text-base font-extrabold text-white tracking-wide flex items-center gap-2">
                            تصفية حسب التصنيف
                            {activeCount > 0 && (
                                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary text-white text-[10px] font-black">
                                    {activeCount}
                                </span>
                            )}
                        </h4>
                        <p className="text-[10px] sm:text-xs text-text-dim mt-0.5">
                            اختر التصنيف والترتيب المناسب لك
                        </p>
                    </div>
                </div>

                {/* Sort Buttons + Clear */}
                <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar">
                    {/* Sort Toggle Group */}
                    <div className="flex bg-black/30 p-1 rounded-xl border border-white/5 flex-shrink-0">
                        {SORT_OPTIONS.map((opt) => {
                            const isActive = currentSort === opt.id;
                            return (
                                <button
                                    key={opt.id}
                                    onClick={() => updateFilter("sort", opt.id === "trending" ? "" : opt.id)}
                                    className={`relative flex items-center gap-1.5 px-3 py-2 rounded-lg text-[11px] sm:text-xs font-bold transition-all duration-300 whitespace-nowrap isolate ${isActive
                                        ? "text-white"
                                        : "text-text-dim hover:text-white"
                                        }`}
                                    aria-pressed={isActive}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="sort-indicator"
                                            className="absolute inset-0 bg-white/10 rounded-lg -z-10 border border-white/5"
                                            transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                                        />
                                    )}
                                    <opt.icon size={13} className={isActive ? "text-primary" : ""} />
                                    <span className="hidden xs:inline sm:inline">{opt.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Clear Button */}
                    <AnimatePresence>
                        {activeCount > 0 && (
                            <motion.button
                                initial={{ opacity: 0, scale: 0.8, width: 0 }}
                                animate={{ opacity: 1, scale: 1, width: "auto" }}
                                exit={{ opacity: 0, scale: 0.8, width: 0 }}
                                onClick={clearAllFilters}
                                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary/10 text-primary border border-primary/20 text-[11px] sm:text-xs font-bold hover:bg-primary/20 transition-colors whitespace-nowrap flex-shrink-0"
                            >
                                <FiX size={13} />
                                مسح الفلاتر
                            </motion.button>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* ─── Divider ─── */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* ─── Genre Chips with Scroll ─── */}
            <div className="relative">
                {/* Scroll Arrow - Start (Right in RTL) */}
                <AnimatePresence>
                    {canScrollStart && (
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => slide("start")}
                            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-bg-surface/90 backdrop-blur-md border border-white/10 flex items-center justify-center shadow-xl text-white hover:bg-primary hover:border-primary transition-all duration-200"
                            aria-label="تصفح للبداية"
                        >
                            <FiChevronRight size={16} />
                        </motion.button>
                    )}
                </AnimatePresence>

                {/* Scroll Arrow - End (Left in RTL) */}
                <AnimatePresence>
                    {canScrollEnd && (
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => slide("end")}
                            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-bg-surface/90 backdrop-blur-md border border-white/10 flex items-center justify-center shadow-xl text-white hover:bg-primary hover:border-primary transition-all duration-200"
                            aria-label="تصفح للنهاية"
                        >
                            <FiChevronLeft size={16} />
                        </motion.button>
                    )}
                </AnimatePresence>

                {/* Edge gradients */}
                {canScrollStart && (
                    <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-bg-dark to-transparent z-10 pointer-events-none" />
                )}
                {canScrollEnd && (
                    <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-bg-dark to-transparent z-10 pointer-events-none" />
                )}

                {/* Chips Container */}
                <div
                    ref={scrollRef}
                    onScroll={() => checkScrollRef.current()}
                    className="flex items-center gap-2.5 overflow-x-auto hide-scrollbar scroll-smooth py-1 px-1"
                >
                    {/* "All" Chip */}
                    <button
                        onClick={() => updateFilter("genre", "")}
                        className={`relative flex-shrink-0 px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 border ${!currentGenre
                            ? "bg-primary text-white border-primary shadow-[0_4px_20px_rgba(230,57,70,0.3)]"
                            : "bg-white/5 text-text-secondary border-white/5 hover:bg-white/10 hover:text-white hover:border-white/10 active:scale-95"
                            }`}
                        aria-pressed={!currentGenre}
                    >
                        الكل
                    </button>

                    {/* Genre Chips */}
                    {validGenres.map((g) => {
                        const isActive = currentGenre === String(g.id);
                        return (
                            <button
                                key={g.id}
                                onClick={() =>
                                    updateFilter("genre", isActive ? "" : String(g.id))
                                }
                                className={`relative flex-shrink-0 px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 border ${isActive
                                    ? "bg-primary text-white border-primary shadow-[0_4px_20px_rgba(230,57,70,0.3)]"
                                    : "bg-white/5 text-text-secondary border-white/5 hover:bg-white/10 hover:text-white hover:border-white/10 active:scale-95"
                                    }`}
                                aria-pressed={isActive}
                            >
                                {g.name}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* ─── Active Filter Info ─── */}
            <AnimatePresence>
                {currentGenre && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="flex items-center gap-2 text-xs text-text-dim pt-1">
                            <span>التصنيف النشط:</span>
                            <span className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary font-bold border border-primary/20">
                                {genres.find((g) => String(g.id) === currentGenre)?.name || currentGenre}
                            </span>
                            <button
                                onClick={() => updateFilter("genre", "")}
                                className="text-text-dim hover:text-primary transition-colors mr-1"
                                aria-label="إزالة التصنيف"
                            >
                                <FiX size={14} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
