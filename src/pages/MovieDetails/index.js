import { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Header from "../../components/Header";
import movies from "../../data/movies";
import { WatchLaterContext } from "../../context/WatchLaterContext";

import "./index.css";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    addToWatchLater,
    watchLaterMovies,
  } = useContext(WatchLaterContext);

  const movie = movies.find(
    item => item.id === Number(id)
  );

  if (!movie) {
    return (
      <>
        <Header />
        <h2>Movie not found</h2>
      </>
    );
  }

  const isAdded = watchLaterMovies.some(
    item => item.id === movie.id
  );

  const handleWatchLater = () => {
    if (!isAdded) {
      addToWatchLater(movie);
    }
  };

  return (
    <>
      <Header />

      <div
        className="movie-details"
        style={{
          backgroundImage: `url(${movie.backdrop})`,
        }}
      >
        <img
          src={movie.poster}
          alt={movie.title}
        />

        <div>
          <h1>{movie.title}</h1>

          <p>
            <strong>{movie.genre}</strong> • {movie.year} • {movie.duration} min • ⭐ {movie.rating}
          </p>

          <p>{movie.description}</p>

          <button
            className={`watch-later-btn ${
              isAdded ? "added" : ""
            }`}
            onClick={handleWatchLater}
          >
            {isAdded
              ? "✓ Added to Watch Later"
              : "+ Watch Later"}
          </button>

          <button
            className="go-back-btn"
            onClick={() => navigate(-1)}
          >
            Go Back
          </button>
        </div>
      </div>
    </>
  );
};

export default MovieDetails;