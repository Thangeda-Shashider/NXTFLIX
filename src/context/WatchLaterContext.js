import { createContext, useEffect, useState } from "react";

export const WatchLaterContext = createContext();

const WatchLaterProvider = ({ children }) => {
  const [watchLaterMovies, setWatchLaterMovies] = useState(() => {
    const savedMovies = localStorage.getItem("watchLater");

    return savedMovies ? JSON.parse(savedMovies) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "watchLater",
      JSON.stringify(watchLaterMovies)
    );
  }, [watchLaterMovies]);

  const addToWatchLater = movie => {
    const alreadyExists = watchLaterMovies.some(
      item => item.id === movie.id
    );

    if (!alreadyExists) {
      setWatchLaterMovies([...watchLaterMovies, movie]);
    }
  };

  const removeFromWatchLater = movieId => {
    setWatchLaterMovies(
      watchLaterMovies.filter(movie => movie.id !== movieId)
    );
  };

  return (
    <WatchLaterContext.Provider
      value={{
        watchLaterMovies,
        addToWatchLater,
        removeFromWatchLater,
      }}
    >
      {children}
    </WatchLaterContext.Provider>
  );
};

export default WatchLaterProvider;