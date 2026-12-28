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
        <div className="flex flex-wrap-reverse justify-center items-center min-h-[65vh] w-full ">
            <div className="flex flex-col justify-center items-center min-h-[65vh] w-1/2 absolute left-0 z-1">
                <div className="flex justify-center items-center min-h-[32.5vh] w-full p-8 ">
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
                <div className="flex flex-col justify-around items-center gap-0.1 min-h-[32.5vh] w-full p-8">
                    <div className="flex gap-4">
                        <p className="font-inter">★{movie.vote_average?.toFixed(1)}/10</p>
                        <p className="font-inter">{movie.release_date?.slice(0, 4) || "N/A"}</p>
                        <p className="font-inter">{movie.certification || "N/A"}</p>
                    </div>
                    <div className="flex gap-4 flex-wrap justify-center font-inter">
                        {movieGenres?.length > 0
                            ? movieGenres.join(" • ")
                            : "Genre Unavailable"}
                    </div>
                    <div><p className="line-clamp-4 font-grotesk text-md">{movie.overview || "No description available."}</p></div>
                    <div className="flex gap-24">
                        <button className="border border-solid border-gray-500 px-4 py-2 rounded-full bg-[#FF0000]">Add to Watchlist</button>
                        <button className="border border-solid border-gray-500 px-4 py-2 rounded-full bg-gray-500">More Info</button>
                    </div>
                </div>
            </div>
            <img src={getBackdropUrl(movie.backdrop_path)} alt={movie.title} className="absolute top-0 right-0 object-cover mask-intersect [-webkit-mask-composite:source-in] mask-[linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.15)_20%,rgba(0,0,0,0.5)_45%,rgba(0,0,0,0.85)_65%,black_80%),linear-gradient(to_top,transparent_0%,black_15%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.15)_20%,rgba(0,0,0,0.5)_45%,rgba(0,0,0,0.85)_65%,black_80%),linear-gradient(to_top,transparent_0%,black_15%)]"></img>
        </div>
    )
}

export default Hero