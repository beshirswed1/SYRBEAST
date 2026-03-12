import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMovieDetails, getMovieCredits, getSimilarMovies, img, playerUrl } from "@/lib/tmdb";
import MediaRow from "@/components/MediaRow";
import { FiPlay, FiStar, FiClock, FiCalendar, FiGlobe } from "react-icons/fi";
import { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";

interface Props { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    try { const m = await getMovieDetails(Number(id)); return { title: `${m.title} | SYRBEAST`, description: m.overview }; }
    catch { return { title: "فيلم | SYRBEAST" }; }
}

export default async function MovieDetailsPage({ params }: Props) {
    const { id } = await params;
    const mid = Number(id);

    let movie, credits, similar;
    try { [movie, credits, similar] = await Promise.all([getMovieDetails(mid), getMovieCredits(mid), getSimilarMovies(mid)]); }
    catch { notFound(); }
    if (!movie) notFound();

    const topCast = credits.cast?.slice(0, 12);
    const streamUrl = playerUrl("movie", mid);

    return (
        <div className="bg-bg-dark">
            {/* Player */}
            <div id="player" className="w-full bg-black pt-16 scroll-mt-24">
                <div className="max-w-[1100px] mx-auto">
                    <div className="aspect-video relative rounded-b-2xl overflow-hidden shadow-2xl shadow-black/60 bg-bg-surface">
                        <iframe
                            src={streamUrl}
                            title={movie.title}
                            className="w-full h-full absolute inset-0"
                            allowFullScreen
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            style={{ border: 0 }}
                        />
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mt-8">
                    <Breadcrumbs
                        items={[
                            { label: "الأفلام", href: "/movies" },
                            { label: movie.title }
                        ]}
                    />
                </div>
                <div className="flex flex-col md:flex-row gap-8 mt-4">
                    {/* Poster */}
                    <div className="flex-shrink-0 mx-auto md:mx-0">
                        <div className="w-[160px] sm:w-[200px] aspect-[2/3] rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/5">
                            <Image src={img(movie.poster_path, "w500")} alt={movie.title} width={200} height={300} className="object-cover w-full h-full" priority />
                        </div>
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                        {(movie.genres && movie.genres.length > 0) && (
                            <div className="flex flex-wrap gap-1.5 mb-3">
                                {movie.genres.map((g) => (
                                    <Link key={g.id} href={`/movies?genre=${g.id}`} className="chip chip-inactive text-[10px]">{g.name}</Link>
                                ))}
                            </div>
                        )}

                        <h1 className="text-2xl sm:text-3xl font-extrabold mb-1">{movie.title}</h1>
                        {movie.tagline && <p className="text-text-dim italic text-xs mb-3">&ldquo;{movie.tagline}&rdquo;</p>}

                        <div className="flex flex-wrap items-center gap-2.5 mb-5">
                            {movie.vote_average > 0 && (
                                <span className="flex items-center gap-1 px-2 py-1 rounded-md bg-gold/10 border border-gold/15 text-gold font-bold text-xs"><FiStar size={11} />{movie.vote_average.toFixed(1)}</span>
                            )}
                            {movie.runtime && (
                                <span className="flex items-center gap-1 text-text-secondary text-xs"><FiClock size={11} />{Math.floor(movie.runtime / 60)} س {movie.runtime % 60} د</span>
                            )}
                            {movie.release_date && (
                                <span className="flex items-center gap-1 text-text-secondary text-xs"><FiCalendar size={11} />{new Date(movie.release_date).toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" })}</span>
                            )}
                            {movie.original_language && (
                                <span className="flex items-center gap-1 text-text-secondary text-xs"><FiGlobe size={11} />{movie.original_language.toUpperCase()}</span>
                            )}
                        </div>

                        <div className="mb-6">
                            <h3 className="text-xs font-bold text-text-dim uppercase tracking-wider mb-1.5">القصة</h3>
                            <p className="text-text-secondary text-sm leading-relaxed">{movie.overview || "لا يوجد ملخص متاح."}</p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <a href="#player" className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-3.5 rounded-xl font-bold transition-all duration-300 backdrop-blur-md hover:-translate-y-1">
                                <FiPlay size={18} className="fill-current" /> مشاهدة
                            </a>
                        </div>
                    </div>
                </div>

                {/* Cast */}
                {topCast?.length > 0 && (
                    <section className="mt-12">
                        <h2 className="section-title mb-5">طاقم التمثيل</h2>
                        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
                            {topCast.map((a) => (
                                <a
                                    key={a.id}
                                    href={`https://www.google.com/search?q=${encodeURIComponent(a.name)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-shrink-0 text-center w-[72px] group block hover:-translate-y-1 transition-transform duration-300"
                                    title={`البحث عن ${a.name} في جوجل`}
                                >
                                    <div className="w-14 h-14 mx-auto rounded-full overflow-hidden bg-bg-elevated ring-1 ring-white/5 group-hover:ring-primary/50 transition-all shadow-lg">
                                        <Image src={img(a.profile_path, "w185")} alt={a.name} width={56} height={56} className="object-cover w-full h-full" />
                                    </div>
                                    <p className="text-[10px] font-semibold text-white mt-2 line-clamp-1 group-hover:text-primary transition-colors">{a.name}</p>
                                    <p className="text-[9px] text-text-dim line-clamp-1 mt-0.5">{a.character}</p>
                                </a>
                            ))}
                        </div>
                    </section>
                )}

                {similar.results?.length > 0 && (
                    <div className="mt-12 pb-14">
                        <MediaRow title="أفلام مشابهة" items={similar.results.slice(0, 20)} mediaType="movie" />
                    </div>
                )}
            </div>
        </div>
    );
}
