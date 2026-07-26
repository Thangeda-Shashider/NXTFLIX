import "./index.css";
import { Link } from "react-router-dom";

const MovieCard = ({
  movie,
  showRemoveButton = false,
  onRemove,
}) => {
  const { title, poster, genre, year, rating } = movie;

  return (
    <Link to={`/movies/${movie.id}`} className="movie-card-link">
      <div className="movie-card">
        <img
          src={poster}
          alt={title}
          className="movie-poster"
        />

        <div className="movie-info">
          <h3 className="movie-title">{title}</h3>

          <p className="movie-rating">⭐ {rating}</p>

          <p className="movie-meta">
            {genre} • {year}
          </p>

          {showRemoveButton && (
            <button
              className="remove-btn"
              onClick={(e) => {
                e.preventDefault();
                onRemove(movie.id);
              }}
            >
              Remove
            </button>
          )}
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;