import { getMovieDetails, playerUrl } from "@/lib/tmdb";
import VideoPlayer from "@/components/VideoPlayer";
import { notFound } from "next/navigation";
import { Metadata } from "next";

interface Props { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    try { const m = await getMovieDetails(Number(id)); return { title: `مشاهدة ${m.title} | SYRBEAST` }; }
    catch { return { title: "مشاهدة | SYRBEAST" }; }
}

export default async function WatchMoviePage({ params }: Props) {
    const { id } = await params;
    const mid = Number(id);

    let movie;
    try { movie = await getMovieDetails(mid); } catch { notFound(); }
    if (!movie) notFound();

    return (
        <div className="fixed inset-0 z-[60]">
            <VideoPlayer src={playerUrl("movie", mid)} title={movie.title} backHref={`/movie/${mid}`} />
        </div>
    );
}
