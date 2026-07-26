import { useState } from "react";

import Header from "../../components/Header";
import MovieCard from "../../components/MovieCard";
import GenreFilter from "../../components/GenreFilter";
import Hero from "../../components/Hero";

import movies, { GENRES } from "../../data/movies";

import "./index.css";

const Home = () => {
  const [selectedGenre, setSelectedGenre] = useState("All");

  const filteredMovies =
    selectedGenre === "All"
      ? movies
      : movies.filter(movie => movie.genre === selectedGenre);

  return (
    <>
      <Header />
      
      <Hero totalMovies={movies.length} />
      <h1>Trending Movies</h1>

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
            <MovieCard
              key={movie.id}
              movie={movie}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default Home;