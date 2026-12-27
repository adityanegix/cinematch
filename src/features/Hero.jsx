import { useState, useEffect } from "react"
import { getBackdropUrl } from "../services/movieApi"

const Hero = ({movies, genres}) => {
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        if (movies.length === 0) return

        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % movies.length)
        }, 7000)

        return () => clearInterval(interval)
    }, [movies.length])

    if (movies.length === 0) return null

    const movie = movies[currentIndex]

    const movieGenres = movie.genre_ids
        ?.map((id) => genres.find((genre) => genre.id === id)?.name)
        .filter(Boolean)

    return (
        <div className="flex flex-wrap-reverse justify-center items-center border border-solid border-blue-500 min-h-[65vh] w-full">
            <div className="flex flex-col justify-center items-center border border-solid border-blue-500 min-h-[65vh] w-1/2">
                <div className="flex justify-center items-center min-h-[32.5vh] w-full p-8 border border-solid border-blue-500">
                    {movie.logoUrl ? (
                        <img
                            src={movie.logoUrl}
                            alt={`${movie.title} logo`}
                            className="max-w-full max-h-40 object-contain"
                        />
                    ) : (
                        <h1 className="text-4xl font-bold text-center">
                            {movie.title}
                        </h1>
                    )}
                </div>
                <div className="flex flex-col justify-around items-center gap-0.1 min-h-[32.5vh] w-full p-8 border border-solid border-blue-500">
                    <div className="flex gap-4">
                        <p>★{movie.vote_average?.toFixed(1)}/10</p>
                        <p>{movie.release_date?.slice(0, 4) || "N/A"}</p>
                        <p>{movie.certification || "N/A"}</p>
                    </div>
                    <div className="flex gap-4 flex-wrap justify-center">
                        {movieGenres?.length > 0
                            ? movieGenres.join(" • ")
                            : "Genre Unavailable"}
                    </div>
                    <div><p>{movie.overview || "No description available."}</p></div>
                    <div className="flex gap-24">
                        <button className="border border-solid border-blue-500 px-4 py-2 rounded-full">Add to Library</button>
                        <button className="border border-solid border-blue-500 px-4 py-2 rounded-full">More Info</button>
                    </div>
                </div>
            </div>
            <img src={getBackdropUrl(movie.backdrop_path)} alt={movie.title} className="border border-solid border-blue-500 min-h-[65vh] w-1/2 object-cover"></img>
        </div>
    )
}

export default Hero