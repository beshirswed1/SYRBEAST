import MediaCard from "./MediaCard";

interface Item {
    id: number; title?: string; name?: string;
    poster_path: string | null; vote_average: number;
    release_date?: string; first_air_date?: string; media_type?: string;
}

interface Props { items: Item[]; mediaType?: "movie" | "tv" }

export default function MediaGrid({ items, mediaType }: Props) {
    if (!items?.length) {
        return (
            <div className="flex flex-col items-center justify-center py-20 bg-bg-surface/50 rounded-xl border border-border">
                <div className="w-20 h-20 rounded-full bg-bg-elevated flex items-center justify-center mb-4 border border-white/5 shadow-inner">
                    <span className="text-3xl filter grayscale">🎬</span>
                </div>
                <p className="text-text-secondary text-lg font-semibold">لا توجد نتائج مطابقة.</p>
                <p className="text-text-dim text-sm mt-1">حاول تعديل خيارات التصفية أو البحث</p>
            </div>
        );
    }
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5 sm:gap-6">
            {items.map((item, i) => {
                const type = (item.media_type as "movie" | "tv") || mediaType || "movie";
                const name = item.title || item.name || "";
                const date = item.release_date || item.first_air_date || "";
                return (
                    <MediaCard
                        key={item.id}
                        id={item.id}
                        title={name}
                        poster={item.poster_path}
                        rating={item.vote_average}
                        year={date ? new Date(date).getFullYear().toString() : ""}
                        mediaType={type}
                        index={i}
                    />
                );
            })}
        </div>
    );
}
