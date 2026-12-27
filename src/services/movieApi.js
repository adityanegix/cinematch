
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
        `/movie/${movieId}?append_to_response=release_dates`
    );
}

export function getIndianCertification(movieDetails) {
    const indianRelease = movieDetails.release_dates.results.find(
        (country) => country.iso_3166_1 === "IN"
    );

    if (!indianRelease) return null;

    const certification = indianRelease.release_dates.find(
        (release) => release.certification
    );

    return certification ? certification.certification : null;
}

export function getPosterUrl(path) {
    if (!path) return null;

    return `https://image.tmdb.org/t/p/w500${path}`;
}

export function getBackdropUrl(path) {
    if (!path) return null;

    return `https://image.tmdb.org/t/p/w1280${path}`;
}
