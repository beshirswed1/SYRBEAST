"use client";

import { motion, Variants } from "framer-motion";

const shimmer: Variants = {
    initial: { opacity: 0.5 },
    animate: {
        opacity: [0.5, 0.8, 0.5],
        transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
    },
};

export function CardSkeleton() {
    return (
        <div className="w-full">
            <motion.div
                variants={shimmer}
                initial="initial"
                animate="animate"
                className="aspect-[2/3] w-full rounded-2xl bg-bg-elevated border border-white/5 shadow-inner"
            />
            <div className="mt-4 space-y-2 px-1">
                <motion.div
                    variants={shimmer}
                    initial="initial"
                    animate="animate"
                    className="h-4 w-[85%] rounded bg-bg-elevated"
                />
                <motion.div
                    variants={shimmer}
                    initial="initial"
                    animate="animate"
                    className="h-3 w-1/3 rounded bg-bg-elevated/60"
                />
            </div>
        </div>
    );
}

export function RowSkeleton({
    count = 6,
    title = true,
}: {
    count?: number;
    title?: boolean;
}) {
    return (
        <section className="py-8 page-container overflow-hidden">
            {title && (
                <div className="mb-6">
                    <motion.div
                        variants={shimmer}
                        initial="initial"
                        animate="animate"
                        className="h-7 w-48 rounded-lg bg-bg-elevated border-r-4 border-primary/40"
                    />
                </div>
            )}
            <div className="flex gap-5 overflow-hidden">
                {Array.from({ length: count }).map((_, i) => (
                    <div
                        key={i}
                        className="flex-shrink-0 w-[140px] sm:w-[170px] lg:w-[200px]"
                    >
                        <CardSkeleton />
                    </div>
                ))}
            </div>
        </section>
    );
}

export function HeroSkeleton() {
    return (
        <div className="relative w-full h-[85vh] min-h-[580px] max-h-[850px] bg-bg-dark overflow-hidden flex items-center">
            <div className="absolute inset-0 skeleton opacity-20" />
            <div className="page-container relative z-10 w-full max-w-2xl space-y-6">
                <motion.div
                    variants={shimmer}
                    initial="initial"
                    animate="animate"
                    className="h-6 w-32 rounded-full bg-bg-elevated/40 border border-white/5"
                />
                <motion.div
                    variants={shimmer}
                    initial="initial"
                    animate="animate"
                    className="h-16 w-full lg:w-[80%] rounded-xl bg-bg-elevated"
                />
                <div className="flex items-center gap-3">
                    <motion.div
                        variants={shimmer}
                        initial="initial"
                        animate="animate"
                        className="h-5 w-16 rounded bg-bg-elevated/60"
                    />
                    <motion.div
                        variants={shimmer}
                        initial="initial"
                        animate="animate"
                        className="h-5 w-16 rounded bg-bg-elevated/60"
                    />
                </div>
                <motion.div
                    variants={shimmer}
                    initial="initial"
                    animate="animate"
                    className="h-24 w-full rounded-xl bg-bg-elevated/40"
                />
                <div className="flex gap-4 pt-4">
                    <motion.div
                        variants={shimmer}
                        initial="initial"
                        animate="animate"
                        className="h-14 w-40 rounded-xl bg-primary/20 border border-primary/20"
                    />
                    <motion.div
                        variants={shimmer}
                        initial="initial"
                        animate="animate"
                        className="h-14 w-40 rounded-xl bg-bg-elevated border border-white/10"
                    />
                </div>
            </div>
        </div>
    );
}

export function DetailsSkeleton() {
    return (
        <div className="bg-bg-dark min-h-screen">
            <div className="w-full bg-black pt-16">
                <div className="max-w-[1100px] mx-auto">
                    <motion.div
                        variants={shimmer}
                        initial="initial"
                        animate="animate"
                        className="aspect-video w-full rounded-b-2xl bg-bg-surface"
                    />
                </div>
            </div>
            <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10 py-12 flex flex-col md:flex-row gap-10">
                <motion.div
                    variants={shimmer}
                    initial="initial"
                    animate="animate"
                    className="w-[200px] aspect-[2/3] rounded-2xl bg-bg-elevated shadow-2xl shrink-0 mx-auto md:mx-0"
                />
                <div className="flex-1 space-y-6">
                    <div className="space-y-3">
                        <motion.div
                            variants={shimmer}
                            initial="initial"
                            animate="animate"
                            className="h-10 w-2/3 rounded-xl bg-bg-elevated"
                        />
                        <motion.div
                            variants={shimmer}
                            initial="initial"
                            animate="animate"
                            className="h-5 w-40 rounded-lg bg-bg-elevated/60"
                        />
                    </div>
                    <div className="flex gap-3">
                        {[1, 2, 3].map((i) => (
                            <motion.div
                                key={i}
                                variants={shimmer}
                                initial="initial"
                                animate="animate"
                                className="h-6 w-16 rounded-full bg-bg-elevated/40"
                            />
                        ))}
                    </div>
                    <motion.div
                        variants={shimmer}
                        initial="initial"
                        animate="animate"
                        className="h-32 w-full rounded-2xl bg-bg-elevated/30"
                    />
                    <div className="flex gap-4">
                        <motion.div
                            variants={shimmer}
                            initial="initial"
                            animate="animate"
                            className="h-12 w-32 rounded-xl bg-bg-elevated"
                        />
                        <motion.div
                            variants={shimmer}
                            initial="initial"
                            animate="animate"
                            className="h-12 w-32 rounded-xl bg-bg-elevated"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
