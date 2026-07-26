import "./index.css";

const GenreFilter = ({
  genres,
  selectedGenre,
  onGenreChange,
}) => {
  return (
    <div className="genre-filter">
      {genres.map((genre) => (
        <button
          key={genre}
          type="button"
          className={
            selectedGenre === genre
              ? "genre-btn active"
              : "genre-btn"
          }
          onClick={() => onGenreChange(genre)}
        >
          {genre}
        </button>
      ))}
    </div>
  );
};

export default GenreFilter;