import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTVDetails, getTVCredits, getSeasonDetails, getSimilarTV, img, playerUrl } from "@/lib/tmdb";
import MediaRow from "@/components/MediaRow";
import SeasonSelector from "@/components/SeasonSelector";
import { FiPlay, FiStar, FiCalendar, FiGlobe, FiTv } from "react-icons/fi";
import { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";

interface Props {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ season?: string; episode?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    try { const s = await getTVDetails(Number(id)); return { title: `${s.name} | SYRBEAST`, description: s.overview }; }
    catch { return { title: "مسلسل | SYRBEAST" }; }
}

export default async function TVDetailsPage({ params, searchParams }: Props) {
    const { id } = await params;
    const sp = await searchParams;
    const tid = Number(id);
    const selectedSeason = Number(sp.season) || 1;
    const selectedEpisode = Number(sp.episode) || 1;

    let show, credits, similar, season;
    try {
        [show, credits, similar] = await Promise.all([getTVDetails(tid), getTVCredits(tid), getSimilarTV(tid)]);
        season = await getSeasonDetails(tid, selectedSeason);
    } catch { notFound(); }
    if (!show) notFound();

    const topCast = credits.cast?.slice(0, 12);
    const seasons = show.seasons?.filter((s) => s.season_number > 0) || [];
    const streamUrl = playerUrl("tv", tid, selectedSeason, selectedEpisode);

    return (
        <div className="bg-bg-dark">
            {/* Player */}
            <div id="player" className="w-full bg-black pt-16 scroll-mt-24">
                <div className="max-w-[1100px] mx-auto">
                    <div className="aspect-video relative rounded-b-2xl overflow-hidden shadow-2xl shadow-black/60 bg-bg-surface">
                        <iframe src={streamUrl} title={show.name} className="w-full h-full absolute inset-0" allowFullScreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" style={{ border: 0 }} />
                    </div>
                    <div className="flex items-center justify-between px-4 mt-3 mb-4">
                        <p className="text-sm font-bold text-text-secondary flex items-center gap-2">
                            <FiPlay className="text-primary" size={14} />
                            الموسم {selectedSeason} — الحلقة {selectedEpisode}
                        </p>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mt-8">
                    <Breadcrumbs
                        items={[
                            { label: "المسلسلات", href: "/tv" },
                            { label: show.name }
                        ]}
                    />
                </div>
                <div className="flex flex-col md:flex-row gap-8 mt-4">
                    <div className="flex-shrink-0 mx-auto md:mx-0">
                        <div className="w-[160px] sm:w-[200px] aspect-[2/3] rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/5">
                            <Image src={img(show.poster_path, "w500")} alt={show.name} width={200} height={300} className="object-cover w-full h-full" priority />
                        </div>
                    </div>

                    <div className="flex-1">
                        {(show.genres && show.genres.length > 0) && (
                            <div className="flex flex-wrap gap-1.5 mb-3">
                                {show.genres.map((g) => (
                                    <Link key={g.id} href={`/tv?genre=${g.id}`} className="chip chip-inactive text-[10px]">{g.name}</Link>
                                ))}
                            </div>
                        )}
                        <h1 className="text-2xl sm:text-3xl font-extrabold mb-1">{show.name}</h1>
                        {show.tagline && <p className="text-text-dim italic text-xs mb-3">&ldquo;{show.tagline}&rdquo;</p>}

                        <div className="flex flex-wrap items-center gap-2.5 mb-5">
                            {show.vote_average > 0 && <span className="flex items-center gap-1 px-2 py-1 rounded-md bg-gold/10 border border-gold/15 text-gold font-bold text-xs"><FiStar size={11} />{show.vote_average.toFixed(1)}</span>}
                            {show.number_of_seasons && <span className="flex items-center gap-1 text-text-secondary text-xs"><FiTv size={11} />{show.number_of_seasons} موسم</span>}
                            {show.first_air_date && <span className="flex items-center gap-1 text-text-secondary text-xs"><FiCalendar size={11} />{new Date(show.first_air_date).getFullYear()}</span>}
                            {show.original_language && <span className="flex items-center gap-1 text-text-secondary text-xs"><FiGlobe size={11} />{show.original_language.toUpperCase()}</span>}
                            <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-bg-elevated border border-border text-text-dim">{show.status}</span>
                        </div>

                        <div className="mb-5">
                            <h3 className="text-xs font-bold text-text-dim uppercase tracking-wider mb-1.5">القصة</h3>
                            <p className="text-text-secondary text-sm leading-relaxed">{show.overview || "لا يوجد ملخص متاح."}</p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 mt-6">
                            <a href="#player" className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-3.5 rounded-xl font-bold transition-all duration-300 backdrop-blur-md hover:-translate-y-1">
                                <FiPlay size={18} className="fill-current" /> مشاهدة
                            </a>
                        </div>
                    </div>
                </div>

                {/* Episodes */}
                <section className="mt-12">
                    <h2 className="section-title mb-5">قائمة الحلقات</h2>
                    {seasons.length > 0 && <SeasonSelector seasons={seasons} selectedSeason={selectedSeason} />}

                    {(season?.episodes && season.episodes.length > 0) && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-5 max-h-[550px] overflow-y-auto hide-scrollbar">
                            {season.episodes.map((ep) => {
                                const isActive = ep.episode_number === selectedEpisode;
                                return (
                                    <Link
                                        key={ep.id}
                                        href={`/tv/${tid}?season=${ep.season_number}&episode=${ep.episode_number}`}
                                        scroll={true}
                                        className={`flex gap-3 p-3 rounded-xl border transition-all duration-200 group ${isActive
                                            ? "bg-primary/5 border-primary/40 shadow-sm"
                                            : "bg-bg-elevated/50 border-border hover:border-primary/20 hover:bg-bg-hover"
                                            }`}
                                    >
                                        <div className="relative flex-shrink-0 w-[100px] aspect-video rounded-lg overflow-hidden bg-bg-surface">
                                            <Image src={img(ep.still_path, "w300")} alt={ep.name} fill className="object-cover" sizes="100px" />
                                            <div className={`absolute inset-0 flex items-center justify-center transition-opacity ${isActive ? "opacity-100 bg-primary/30" : "opacity-0 group-hover:opacity-100 bg-black/40"}`}>
                                                <div className={`w-7 h-7 rounded-full flex items-center justify-center ${isActive ? "bg-primary" : "bg-white/20 backdrop-blur-sm"}`}>
                                                    <FiPlay size={12} className="text-white mr-[-1px]" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex-1 min-w-0 flex flex-col justify-center">
                                            <div className="flex items-center gap-1.5 mb-0.5">
                                                <span className={`text-[10px] font-bold ${isActive ? "text-primary" : "text-text-dim"}`}>ح{ep.episode_number}</span>
                                                <h3 className={`text-xs font-semibold line-clamp-1 ${isActive ? "text-primary" : "text-white group-hover:text-primary-hover"} transition-colors`}>{ep.name}</h3>
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] text-text-dim">
                                                {ep.runtime && <span>{ep.runtime} د</span>}
                                                {ep.air_date && <span>{new Date(ep.air_date).toLocaleDateString("ar-EG", { month: "short", day: "numeric" })}</span>}
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </section>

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
                                </a>
                            ))}
                        </div>
                    </section>
                )}

                {similar.results?.length > 0 && (
                    <div className="mt-12 pb-14">
                        <MediaRow title="مسلسلات مشابهة" items={similar.results.slice(0, 20)} mediaType="tv" />
                    </div>
                )}
            </div>
        </div>
    );
}
