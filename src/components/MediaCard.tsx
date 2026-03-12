"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiPlay, FiStar } from "react-icons/fi";
import { img } from "@/lib/tmdb";

interface Props {
    id: number; title: string; poster: string | null;
    rating: number; year: string; mediaType: "movie" | "tv";
    index?: number;
}

export default function MediaCard({ id, title, poster, rating, year, mediaType, index = 0 }: Props) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
            viewport={{ once: true }}
            className="group"
        >
            <Link href={`/${mediaType}/${id}`} className="block relative">
                {/* Poster Wrapper */}
                <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-bg-elevated border border-white/5 transition-all duration-500 group-hover:border-primary/40 group-hover:shadow-[0_0_40px_rgba(230,57,70,0.15)] group-hover:-translate-y-1.5 focus:outline-none focus:ring-2 focus:ring-primary/50">
                    <Image
                        src={img(poster, "w500")}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 200px"
                        loading="lazy"
                    />

                    {/* Luxury Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/95 via-bg-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileHover={{ opacity: 1, y: 0 }}
                            className="w-11 h-11 rounded-full bg-primary/90 flex items-center justify-center mx-auto mb-4 shadow-xl shadow-primary/30 backdrop-blur-md border border-white/10"
                        >
                            <FiPlay className="text-white fill-current ml-1" size={18} />
                        </motion.div>

                        <p className="text-white text-xs font-bold text-center leading-tight line-clamp-2 drop-shadow-md mb-1">{title}</p>

                    </div>

                    {/* Rating Badge */}
                    {rating > 0 && (
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/60 backdrop-blur-md text-[10px] font-bold border border-white/5 group-hover:bg-primary/80 transition-colors duration-300">
                            <FiStar className="text-gold group-hover:text-white" size={11} />
                            <span className="text-white/90 group-hover:text-white">{rating.toFixed(1)}</span>
                        </div>
                    )}
                </div>

                {/* Header-like Info below */}
                <div className="mt-3.5 space-y-1 px-1">
                    <h3 className="text-sm font-bold text-text-white line-clamp-1 group-hover:text-primary transition-colors duration-300">
                        {title}
                    </h3>
                    <div className="flex items-center gap-2">
                        <span className="text-text-dim text-[11px] font-medium">{year}</span>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span className="text-[10px] font-bold text-text-secondary uppercase tracking-tight">
                            {mediaType === "tv" ? "مسلسل" : "فيلم"}
                        </span>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
