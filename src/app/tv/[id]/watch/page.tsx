import { getTVDetails, playerUrl } from "@/lib/tmdb";
import VideoPlayer from "@/components/VideoPlayer";
import { notFound } from "next/navigation";
import { Metadata } from "next";

interface Props {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ s?: string; e?: string }>;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
    const { id } = await params;
    const sp = await searchParams;
    try { const show = await getTVDetails(Number(id)); return { title: `مشاهدة ${show.name} م${sp.s || 1} ح${sp.e || 1} | SYRBEAST` }; }
    catch { return { title: "مشاهدة | SYRBEAST" }; }
}

export default async function WatchTVPage({ params, searchParams }: Props) {
    const { id } = await params;
    const sp = await searchParams;
    const tid = Number(id);
    const season = Number(sp.s) || 1;
    const episode = Number(sp.e) || 1;

    let show;
    try { show = await getTVDetails(tid); } catch { notFound(); }
    if (!show) notFound();

    return (
        <div className="fixed inset-0 z-[60]">
            <VideoPlayer
                src={playerUrl("tv", tid, season, episode)}
                title={`${show.name} — الموسم ${season} الحلقة ${episode}`}
                backHref={`/tv/${tid}?season=${season}`}
            />
        </div>
    );
}
