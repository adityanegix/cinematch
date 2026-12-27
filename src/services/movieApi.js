
const BASE_URL = "https://api.themoviedb.org/3";

const ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

async function fetchFromTMDB(endpoint) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        headers: {
            Authorization: `Bearer ${ACCESS_TOKEN}`,
            accept: "application/json",
        },
    });

    if (!response.ok) {
        throw new Error(`TMDB API Error: ${response.status}`);
    }

    return response.json();
}

export function getTrendingMovies() {
    return fetchFromTMDB("/trending/movie/week");
}

export function getMovieGenres() {
    return fetchFromTMDB("/genre/movie/list");
}

export function getMovieDetails(movieId) {
    return fetchFromTMDB(
        `/movie/${movieId}?append_to_response=release_dates,images&include_image_language=en,null`
    );
}

export function getMovieLogoUrl(movieDetails) {
    const logos = movieDetails.images?.logos || [];

    const logo =
        logos.find((item) => item.iso_639_1 === "en") ||
        logos.find((item) => item.iso_639_1 === null) ||
        logos[0];

    if (!logo) return null;

    return `https://image.tmdb.org/t/p/w500${logo.file_path}`;
}

export function getIndianCertification(movieDetails) {
    const indianRelease = movieDetails.release_dates?.results.find(
        (country) => country.iso_3166_1 === "IN"
    );

    if (!indianRelease) return null;

    const certification = indianRelease.release_dates.find(
        (release) => release.certification
    );

    return certification?.certification || null;
}

export function getPosterUrl(path) {
    if (!path) return null;

    return `https://image.tmdb.org/t/p/w500${path}`;
}

export function getBackdropUrl(path) {
    if (!path) return null;

    return `https://image.tmdb.org/t/p/w1280${path}`;
}
