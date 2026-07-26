import { useState } from "react";

import Header from "../../components/Header";
import Hero from "../../components/Hero";
import GenreFilter from "../../components/GenreFilter";
import MovieCard from "../../components/MovieCard";

import movies, { GENRES } from "../../data/movies";

import "./index.css";

const trendingMovies = [...movies]
  .sort((a, b) => Number(b.rating) - Number(a.rating))
  .slice(0, 16);

const freshReleaseMovies = movies
  .filter(movie => movie.year >= 2015)
  .slice(0, 16);

const Home = () => {
  const [selectedGenre, setSelectedGenre] = useState("All");

  const filteredMovies =
    selectedGenre === "All"
      ? movies
      : movies.filter(movie => movie.genre === selectedGenre);

  return (
    <div className="home-page">
      <Header />

      <div className="home-content">
        <Hero totalMovies={movies.length} />

        <h2 className="section-title">Trending Now</h2>

        <div className="marquee marquee-left">
        <div className="marquee-track">
          {[...trendingMovies, ...trendingMovies].map((movie, index) => (
        <MovieCard
        key={`${movie.id}-${index}`}
        movie={movie}
        />
        ))}
      </div>
    </div>

        <h2 className="section-title">Fresh Releases</h2>

        <div className="marquee marquee-right">
        <div className="marquee-track reverse">
        {[...freshReleaseMovies, ...freshReleaseMovies].map((movie, index) => (
        <MovieCard
        key={`${movie.id}-${index}`}
        movie={movie}
        />
        ))}
    </div>
    </div>

        <h2 className="section-title">Browse Movies</h2>

        <GenreFilter
          genres={GENRES}
          selectedGenre={selectedGenre}
          onGenreChange={setSelectedGenre}
        />

        {filteredMovies.length === 0 ? (
          <h2>No movies found for this genre.</h2>
        ) : (
          <div className="movies-container">
            {filteredMovies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;