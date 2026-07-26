import "./index.css";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <img
        src={movie.poster}
        alt={movie.title}
        className="movie-poster"
      />

      <h3>{movie.title}</h3>

      <p>{movie.genre}</p>

      <p>{movie.year}</p>

      <p>⭐ {movie.rating}</p>
    </div>
  );
};

export default MovieCard;