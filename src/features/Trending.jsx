import Card from "../components/Card"

const Trending = ({movies, genres}) => {

    return (
        <>
        <div className="px-8 py-3 text-2xl border-solid border-gray-500 relative z-1 font-grotesk"><h3>Trending</h3></div>

        <div className="flex px-5 overflow-x-auto snap-x snap-mandatory overscroll-x-contain">
            {movies.map((movie) => {
                return <div className="shrink-0 snap-start"><Card
                key={movie.id}
                movie={movie}
                genres={genres}
                    /></div>
            })}
        </div>
        </>
        
    )
}

export default Trending