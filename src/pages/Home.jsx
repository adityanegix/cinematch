import React, { useState, useEffect } from 'react'
import Header from '../components/Header'
import Hero from '../features/Hero'
import Trending from '../features/Trending'
import {
    getMovieGenres,
    getTrendingMovies,
    getMovieDetails,
    getIndianCertification,
    getMovieLogoUrl
} from '../services/movieApi'

const Home = () => {
  const [movies, setMovies] = useState([])
  const [genres, setGenres] = useState([])

  useEffect(() => {
    const fetchData = async () => {
        try {
            const [moviesData, genresData] = await Promise.all([
                getTrendingMovies(),
                getMovieGenres()
            ])

            const trendingMovies = moviesData?.results || []

            const enrichedMovies = await Promise.all(
                trendingMovies.map(async (movie) => {
                    try {
                        const details = await getMovieDetails(movie.id)

                        return {
                            ...movie,
                            certification: getIndianCertification(details),
                            logoUrl: getMovieLogoUrl(details)
                        }
                    } catch (error) {
                        console.error(`Failed to fetch details for ${movie.title}:`, error)

                        return {
                            ...movie,
                            certification: null,
                            logoUrl: null
                        }
                    }
                })
            )

            setMovies(enrichedMovies)
            setGenres(genresData?.genres || [])

        } catch (error) {
            console.error("Failed to fetch movie data:", error)
        }
    } 

    fetchData()
  }, [])

  return (
    <>
    <Header/>
    <Hero movies={movies} genres={genres}/>
    <Trending movies={movies} genres={genres}/>
    </>
  )
}

export default Home
