import Hero from "@/components/Hero";
import MediaRow from "@/components/MediaRow";
import { getTrending, getPopularMovies, getTopRatedMovies, getPopularTV, getTopRatedTV, getNowPlayingMovies } from "@/lib/tmdb";
import { FiTrendingUp, FiFilm, FiActivity, FiTv, FiStar, FiAward } from "react-icons/fi";

export default async function HomePage() {
  const [trending, popular, topRated, nowPlaying, popularTV, topRatedTV] = await Promise.all([
    getTrending("week"),
    getPopularMovies(),
    getTopRatedMovies(),
    getNowPlayingMovies(),
    getPopularTV(),
    getTopRatedTV(),
  ]);

  const heroItems = trending.results
    ?.filter((m) => m.backdrop_path && ((m as { media_type?: string }).media_type === "movie" || (m as { media_type?: string }).media_type === "tv"))
    .slice(0, 6)
    .map((hero) => {
      const heroTitle = (hero as { title?: string; name?: string })?.title || (hero as { name?: string })?.name || "";
      const heroDate = (hero as { release_date?: string; first_air_date?: string })?.release_date || (hero as { first_air_date?: string })?.first_air_date || "";
      const heroType = ((hero as { media_type?: string })?.media_type === "tv" ? "tv" : "movie") as "movie" | "tv";

      return {
        id: hero.id,
        title: heroTitle,
        overview: hero.overview,
        backdrop: hero.backdrop_path,
        rating: hero.vote_average,
        year: heroDate ? new Date(heroDate).getFullYear().toString() : "",
        mediaType: heroType,
      };
    }) || [];

  return (
    <div>
      {heroItems.length > 0 && (
        <Hero items={heroItems} />
      )}

      <div className="-mt-8 relative z-10 space-y-2 pb-12">
        <MediaRow title={<span className="flex items-center gap-2"><FiTrendingUp className="text-primary" /> الأكثر رواجاً هذا الأسبوع</span>} items={trending.results?.filter((r) => r.id !== heroItems[0]?.id).slice(0, 20)} autoPlay />
        <MediaRow title={<span className="flex items-center gap-2"><FiActivity className="text-primary" /> يُعرض الآن في السينما</span>} items={nowPlaying.results?.slice(0, 20)} mediaType="movie" autoPlay />
        <MediaRow title={<span className="flex items-center gap-2"><FiFilm className="text-primary" /> أفلام شائعة</span>} items={popular.results?.slice(0, 20)} mediaType="movie" autoPlay />
        <MediaRow title={<span className="flex items-center gap-2"><FiTv className="text-primary" /> مسلسلات شائعة</span>} items={popularTV.results?.slice(0, 20)} mediaType="tv" autoPlay />
        <MediaRow title={<span className="flex items-center gap-2"><FiStar className="text-primary" /> الأعلى تقييماً — أفلام</span>} items={topRated.results?.slice(0, 20)} mediaType="movie" autoPlay />
        <MediaRow title={<span className="flex items-center gap-2"><FiAward className="text-primary" /> الأعلى تقييماً — مسلسلات</span>} items={topRatedTV.results?.slice(0, 20)} mediaType="tv" autoPlay />
      </div>
    </div>
  );
}
