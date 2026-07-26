import { useContext } from "react";
import { Link } from "react-router-dom";

import Header from "../../components/Header";
import MovieCard from "../../components/MovieCard";
import { WatchLaterContext } from "../../context/WatchLaterContext";

import "./index.css";

const WatchLater = () => {
  const {
    watchLaterMovies,
    removeFromWatchLater,
  } = useContext(WatchLaterContext);

  return (
    <>
      <Header />

      <div className="watch-later-page">
        <h1 className="watch-title">Watch Later</h1>

        {watchLaterMovies.length === 0 ? (
          <div className="empty-state">
            <h2>Your Watch Later list is empty.</h2>

            <p>
              Save your favourite movies and watch them anytime.
            </p>

            <Link to="/">
              <button className="explore-btn">
                Browse Movies
              </button>
            </Link>
          </div>
        ) : (
          <div className="movies-container">
            {watchLaterMovies.map(movie => (
              <MovieCard
                key={movie.id}
                movie={movie}
                showRemoveButton
                onRemove={removeFromWatchLater}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default WatchLater;