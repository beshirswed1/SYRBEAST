const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE = process.env.NEXT_PUBLIC_TMDB_BASE_URL || "https://api.themoviedb.org/3";
export const IMG = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE || "https://image.tmdb.org/t/p";

// ─── Types ───

export interface Genre { id: number; name: string }

export interface Movie {
    id: number; title: string; overview: string;
    poster_path: string | null; backdrop_path: string | null;
    release_date: string; vote_average: number; vote_count: number;
    genre_ids?: number[]; genres?: Genre[];
    runtime?: number; tagline?: string; status?: string;
    original_language?: string; popularity?: number;
}

export interface TVShow {
    id: number; name: string; overview: string;
    poster_path: string | null; backdrop_path: string | null;
    first_air_date: string; vote_average: number; vote_count: number;
    genre_ids?: number[]; genres?: Genre[];
    number_of_seasons?: number; number_of_episodes?: number;
    status?: string; tagline?: string;
    original_language?: string; seasons?: Season[];
}

export interface Season {
    id: number; name: string; overview: string;
    poster_path: string | null; season_number: number;
    episode_count: number; air_date: string | null;
    episodes?: Episode[];
}

export interface Episode {
    id: number; name: string; overview: string;
    still_path: string | null; air_date: string | null;
    episode_number: number; season_number: number;
    runtime: number | null; vote_average: number;
}

export interface Cast {
    id: number; name: string; character: string;
    profile_path: string | null; order: number;
}

export type MediaItem = (Movie & { media_type?: string }) | (TVShow & { media_type?: string });

export interface Page<T> { page: number; results: T[]; total_pages: number; total_results: number }

// ─── Fetcher ───

async function api<T>(ep: string, p: Record<string, string> = {}): Promise<T> {
    const sp = new URLSearchParams({ api_key: API_KEY || "", language: "ar", ...p });
    const r = await fetch(`${BASE}${ep}?${sp}`, { next: { revalidate: 3600 } });
    if (!r.ok) throw new Error(`TMDB ${r.status}`);
    return r.json();
}

// ─── Movies ───

export const getTrending = (t: "day" | "week" = "week") => api<Page<MediaItem>>(`/trending/all/${t}`);
export const getPopularMovies = (p = 1) => api<Page<Movie>>("/movie/popular", { page: String(p) });
export const getTopRatedMovies = (p = 1) => api<Page<Movie>>("/movie/top_rated", { page: String(p) });
export const getUpcomingMovies = (p = 1) => api<Page<Movie>>("/movie/upcoming", { page: String(p) });
export const getNowPlayingMovies = (p = 1) => api<Page<Movie>>("/movie/now_playing", { page: String(p) });
export const getMovieDetails = (id: number) => api<Movie>(`/movie/${id}`);
export const getMovieCredits = (id: number) => api<{ cast: Cast[] }>(`/movie/${id}/credits`);
export const getSimilarMovies = (id: number) => api<Page<Movie>>(`/movie/${id}/similar`);
export const getMovieGenres = () => api<{ genres: Genre[] }>("/genre/movie/list");
const SORT_MAP_MOVIE: Record<string, string> = {
    trending: "popularity.desc",
    newest: "primary_release_date.desc",
    top_rated: "vote_average.desc",
};

export const discoverMovies = (p = 1, genre = "", sort = "trending") => {
    const sortBy = SORT_MAP_MOVIE[sort] || "popularity.desc";
    const today = new Date().toISOString().split('T')[0];
    const params: Record<string, string> = {
        page: String(p),
        sort_by: sortBy,
        without_genres: "10749", // Block romance
        "primary_release_date.lte": today // No future movies
    };
    if (genre) params.with_genres = genre;
    if (sort === "top_rated") params["vote_count.gte"] = "200";
    return api<Page<Movie>>("/discover/movie", params);
};

// ─── TV ───

export const getPopularTV = (p = 1) => api<Page<TVShow>>("/tv/popular", { page: String(p) });
export const getTopRatedTV = (p = 1) => api<Page<TVShow>>("/tv/top_rated", { page: String(p) });
export const getTVDetails = (id: number) => api<TVShow>(`/tv/${id}`);
export const getTVCredits = (id: number) => api<{ cast: Cast[] }>(`/tv/${id}/credits`);
export const getSimilarTV = (id: number) => api<Page<TVShow>>(`/tv/${id}/similar`);
export const getSeasonDetails = (tvId: number, s: number) => api<Season>(`/tv/${tvId}/season/${s}`);
export const getTVGenres = () => api<{ genres: Genre[] }>("/genre/tv/list");
const SORT_MAP_TV: Record<string, string> = {
    trending: "popularity.desc",
    newest: "first_air_date.desc",
    top_rated: "vote_average.desc",
};

export const discoverTV = (p = 1, genre = "", sort = "trending") => {
    const sortBy = SORT_MAP_TV[sort] || "popularity.desc";
    const today = new Date().toISOString().split('T')[0];
    const params: Record<string, string> = {
        page: String(p),
        sort_by: sortBy,
        without_genres: "10749", // Block romance
        "first_air_date.lte": today // No future TV shows
    };
    if (genre) params.with_genres = genre;
    if (sort === "top_rated") params["vote_count.gte"] = "100";
    return api<Page<TVShow>>("/discover/tv", params);
};

// ─── Search ───

export const searchMulti = (q: string, p = 1) =>
    api<Page<MediaItem>>("/search/multi", { query: q, page: String(p) });

// ─── Helpers ───

export function img(path: string | null, size = "w500"): string {
    if (!path) return "/no-poster.svg";
    return `${IMG}/${size}${path}`;
}

/** SuperEmbed player URL */
export function playerUrl(type: "movie" | "tv", id: number, season?: number, episode?: number) {
    const base = `https://multiembed.mov/?video_id=${id}&tmdb=1`;
    if (type === "tv" && season !== undefined && episode !== undefined) {
        return `${base}&s=${season}&e=${episode}`;
    }
    return base;
}
