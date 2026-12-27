import React, { useState, useEffect } from 'react'
import Header from '../components/Header'
import Hero from '../features/Hero'
import Trending from '../features/Trending'
import { getMovieGenres, getTrendingMovies } from '../services/movieApi'

const App = () => {
  const [movies, setMovies] = useState([])
  const [genres, setGenres] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [moviesData, genresData] = await Promise.all([
          getTrendingMovies(),
          getMovieGenres()
        ])
        setMovies(moviesData?.results || moviesData || [])
        setGenres(genresData?.genres || genresData || [])
      } catch (error) {
        console.error("Failed to fetch movie data:", error)
      }
    }

    fetchData()
  }, [])

  return (
    <>
    <Header/>
    <Hero/>
    <Trending movies={movies} genres={genres}/>
    </>
  )
}

export default App
