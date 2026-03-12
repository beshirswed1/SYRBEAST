import { getMovieGenres, discoverMovies } from "@/lib/tmdb";
import MediaGrid from "@/components/MediaGrid";
import FilterBar from "@/components/FilterBar";
import Link from "next/link";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";

interface Props { searchParams: Promise<{ genre?: string; page?: string; sort?: string }> }

export const metadata: Metadata = {
    title: "تصفّح الأفلام | SYRBEAST",
    description: "اكتشف أحدث الأفلام الشائعة والأعلى تقييماً حسب التصنيف.",
};

export default async function MoviesPage({ searchParams }: Props) {
    const { genre, page, sort } = await searchParams;
    const currentPage = Number(page) || 1;
    const activeSort = sort || "trending";

    const [{ genres }, results] = await Promise.all([
        getMovieGenres(),
        discoverMovies(currentPage, genre || "", activeSort),
    ]);

    const activeGenreName = genre ? genres.find((g) => String(g.id) === genre)?.name : null;

    return (
        <div className="pt-24 pb-16 min-h-screen">
            <div className="page-container">
                {/* Header */}
                <Breadcrumbs
                    items={[
                        { label: "الأفلام" },
                        ...(activeGenreName ? [{ label: activeGenreName }] : [])
                    ]}
                />
                <div className="mb-2 mt-4">
                    <h1 className="text-3xl font-extrabold">
                        تصفّح <span className="text-primary">الأفلام</span>
                    </h1>
                    <p className="text-text-secondary text-sm mt-1">
                        {activeGenreName
                            ? `عرض أفلام "${activeGenreName}" — صفحة ${currentPage}`
                            : `اكتشف أفلاماً من جميع التصنيفات — صفحة ${currentPage}`}
                    </p>
                </div>

                <FilterBar genres={genres} />

                <MediaGrid items={results.results} mediaType="movie" />

                {/* Advanced Pagination */}
                {(() => {
                    const total = Math.min(results.total_pages, 500);
                    if (total <= 1) return null;

                    const maxVisible = 5;
                    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
                    const end = Math.min(total, start + maxVisible - 1);

                    if (end - start + 1 < maxVisible) {
                        start = Math.max(1, end - maxVisible + 1);
                    }

                    const pages = [];
                    for (let i = start; i <= end; i++) {
                        pages.push(i);
                    }

                    const buildHref = (p: number) => {
                        const params = new URLSearchParams();
                        if (genre) params.set("genre", genre);
                        if (sort && sort !== "trending") params.set("sort", sort);
                        params.set("page", String(p));
                        return `/movies?${params.toString()}`;
                    };

                    return (
                        <div className="flex flex-col items-center gap-4 mt-16 pb-8">
                            <div className="flex items-center justify-center gap-2">
                                {currentPage > 1 && (
                                    <Link
                                        href={buildHref(currentPage - 1)}
                                        className="flex items-center justify-center w-10 h-10 rounded-xl bg-bg-elevated hover:bg-white/10 border border-white/5 transition-all text-white hover:-translate-x-1"
                                    >
                                        <FiChevronRight size={18} />
                                    </Link>
                                )}

                                {start > 1 && (
                                    <>
                                        <Link href={buildHref(1)} className="flex items-center justify-center w-10 h-10 rounded-xl bg-bg-elevated hover:bg-white/10 border border-white/5 transition-all text-white text-sm font-bold">
                                            1
                                        </Link>
                                        {start > 2 && <span className="text-text-dim px-1">...</span>}
                                    </>
                                )}

                                {pages.map((p) => (
                                    <Link
                                        key={p}
                                        href={buildHref(p)}
                                        className={`flex items-center justify-center w-10 h-10 rounded-xl transition-all text-sm font-bold ${currentPage === p
                                                ? "bg-primary text-white border border-primary/50 shadow-[0_0_15px_rgba(230,57,70,0.3)] scale-110"
                                                : "bg-bg-elevated hover:bg-white/10 border border-white/5 text-text-secondary hover:text-white"
                                            }`}
                                    >
                                        {p}
                                    </Link>
                                ))}

                                {end < total && (
                                    <>
                                        {end < total - 1 && <span className="text-text-dim px-1">...</span>}
                                        <Link href={buildHref(total)} className="flex items-center justify-center w-10 h-10 rounded-xl bg-bg-elevated hover:bg-white/10 border border-white/5 transition-all text-white text-sm font-bold">
                                            {total}
                                        </Link>
                                    </>
                                )}

                                {currentPage < total && (
                                    <Link
                                        href={buildHref(currentPage + 1)}
                                        className="flex items-center justify-center w-10 h-10 rounded-xl bg-bg-elevated hover:bg-white/10 border border-white/5 transition-all text-white hover:translate-x-1"
                                    >
                                        <FiChevronLeft size={18} />
                                    </Link>
                                )}
                            </div>
                        </div>
                    );
                })()}
            </div>
        </div>
    );
}
