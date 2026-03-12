import { searchMulti } from "@/lib/tmdb";
import MediaGrid from "@/components/MediaGrid";
import Link from "next/link";
import { FiSearch, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";

interface Props { searchParams: Promise<{ q?: string; page?: string }> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
    const { q } = await searchParams;
    return {
        title: q ? `نتائج "${q}" | SYRBEAST` : "بحث | SYRBEAST",
    };
}

export default async function SearchPage({ searchParams }: Props) {
    const { q, page } = await searchParams;
    const currentPage = Number(page) || 1;

    const badWords = [
        "إباحي", "إباحية", "جنس", "جنسي", "عري", "عاري", "عارية",
        "للكبار فقط", "+18", "سكس", "بورن", "شذوذ", "مثليين",
        "أفلام ممنوعة", "أوضاع", "نيك", "بزاز", "نهود", "كس", "طيز", "زب",
        "porn", "pornography", "sex", "sexual", "nude", "nudity",
        "adult", "adult content", "xxx", "hentai", "erotica",
        "softcore", "hardcore"
    ];

    const isBlocked = q ? badWords.some(word => q.toLowerCase().includes(word.toLowerCase())) : false;

    if (isBlocked) {
        return (
            <div className="pt-32 pb-16 min-h-[80vh] flex items-center justify-center">
                <div className="page-container max-w-2xl text-center flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20 mb-8 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
                        <span className="text-4xl">⚠️</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-black text-white mb-6">تنبيه: محتوى محظور</h1>

                    <div className="bg-bg-elevated/50 border border-border p-8 rounded-3xl backdrop-blur-md mb-8 w-full">
                        <p className="text-xl sm:text-2xl font-bold text-gold leading-relaxed mb-6 font-arabic whitespace-pre-wrap text-center">
                            ﴿وَلَا تَقْرَبُوا الزِّنَىٰ إِنَّهُ كَانَ فَاحِشَةً وَسَاءَ سَبِيلًا﴾
                        </p>
                        <p className="text-sm text-text-dim text-left">— سورة الإسراء 32</p>
                    </div>

                    <p className="text-text-secondary text-lg mb-8">
                        نرجو استخدام الموقع فيما ينفعك ويليق بالأخلاق والقيم. لا تحاول البحث عن محتوى غير لائق.
                    </p>

                    <Link href="/" className="btn-primary px-8 py-4 text-base shadow-[0_0_20px_rgba(230,57,70,0.3)]">
                        العودة للصفحة الرئيسية
                    </Link>
                </div>
            </div>
        );
    }

    let results = null;
    if (q) {
        results = await searchMulti(q, currentPage);
        results.results = results.results.filter((r) => {
            const mt = (r as { media_type?: string }).media_type;
            return mt === "movie" || mt === "tv";
        });
    }

    // Advanced Pagination Logic
    const renderPagination = () => {
        if (!results || results.total_pages <= 1) return null;

        const total = Math.min(results.total_pages, 500);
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

        return (
            <div className="flex flex-col items-center gap-4 mt-16 pb-8">
                <div className="flex items-center justify-center gap-2">
                    {currentPage > 1 && (
                        <Link
                            href={`/search?q=${encodeURIComponent(q || "")}&page=${currentPage - 1}`}
                            className="flex items-center justify-center w-10 h-10 rounded-xl bg-bg-elevated hover:bg-white/10 border border-white/5 transition-all text-white hover:-translate-x-1"
                        >
                            <FiChevronRight size={18} />
                        </Link>
                    )}

                    {start > 1 && (
                        <>
                            <Link href={`/search?q=${encodeURIComponent(q || "")}&page=1`} className="flex items-center justify-center w-10 h-10 rounded-xl bg-bg-elevated hover:bg-white/10 border border-white/5 transition-all text-white text-sm font-bold">
                                1
                            </Link>
                            {start > 2 && <span className="text-text-dim px-1">...</span>}
                        </>
                    )}

                    {pages.map((p) => (
                        <Link
                            key={p}
                            href={`/search?q=${encodeURIComponent(q || "")}&page=${p}`}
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
                            <Link href={`/search?q=${encodeURIComponent(q || "")}&page=${total}`} className="flex items-center justify-center w-10 h-10 rounded-xl bg-bg-elevated hover:bg-white/10 border border-white/5 transition-all text-white text-sm font-bold">
                                {total}
                            </Link>
                        </>
                    )}

                    {currentPage < total && (
                        <Link
                            href={`/search?q=${encodeURIComponent(q || "")}&page=${currentPage + 1}`}
                            className="flex items-center justify-center w-10 h-10 rounded-xl bg-bg-elevated hover:bg-white/10 border border-white/5 transition-all text-white hover:translate-x-1"
                        >
                            <FiChevronLeft size={18} />
                        </Link>
                    )}
                </div>
            </div>
        );
    };

    return (
        <div className="pt-24 pb-16 min-h-screen">
            <div className="page-container">
                <Breadcrumbs
                    items={[
                        { label: "البحث" },
                        ...(q ? [{ label: `نتائج: ${q}` }] : [])
                    ]}
                />
                <div className="mb-8 mt-4">
                    <h1 className="text-3xl font-extrabold mb-1">
                        {q ? (
                            <>نتائج البحث عن <span className="text-primary">&ldquo;{q}&rdquo;</span></>
                        ) : (
                            <>ابحث عن <span className="text-primary">أفلام ومسلسلات</span></>
                        )}
                    </h1>
                    {results && (
                        <p className="text-text-secondary text-sm">
                            {results.total_results > 0
                                ? `تم العثور على ${results.total_results.toLocaleString("ar-EG")} نتيجة`
                                : "لا توجد نتائج مطابقة لبحثك"}
                        </p>
                    )}
                </div>

                {results ? (
                    <>
                        <MediaGrid items={results.results} />
                        {renderPagination()}
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center py-28">
                        <div className="w-20 h-20 rounded-2xl bg-bg-elevated border border-border flex items-center justify-center mb-5">
                            <FiSearch className="text-text-dim" size={30} />
                        </div>
                        <p className="text-text-secondary text-sm">استخدم شريط البحث أعلاه للبحث عن أفلام ومسلسلات</p>
                    </div>
                )}
            </div>
        </div>
    );
}
