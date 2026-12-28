import { getPosterUrl } from "../services/movieApi"

const Card = ({movie, genres}) => {
    const movieGenres = movie.genre_ids?.map((id)=>genres?.find((genre)=>id === genre.id)?.name).filter(Boolean)

    return (
        <div className="border border-solid border-gray-500 rounded-2xl w-50 flex flex-col m-2 overflow-hidden absolute relative z-1">
            <img src={getPosterUrl(movie.poster_path)} alt={movie.title} className="w-full aspect-2/3 object-cover"/>
            <div className="p-2 bg-black text-white">
                <div className="h-12">
                    <p className="leading-6 line-clamp-2">
                        {movie.title}
                    </p>
                </div>

                <div className="h-12 mt-2 text-sm flex justify-between">
                    <p className="leading-6 line-clamp-1 w-1/2">• {movie.release_date?.slice(0, 4) || "N/A"}</p>
                    <p className="leading-6 line-clamp-2 w-1/2">• {movieGenres?.join(', ') || "Genre Unavailable"}</p>
                </div>
            </div>
        </div>
    )
}

export default Card