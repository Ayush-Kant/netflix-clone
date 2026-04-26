import { useSelector } from "react-redux";
import MovieList from "./MovieList";
import "./SecondaryContainer.css";

function SecondaryContainer() {
  const movies = useSelector((store) => store.movie);

  return (
    <div className="secondary-container">
      <MovieList title="Now Playing" movies={movies.nowPlayingMovies} />
      <MovieList title="Popular" movies={movies.popularMovies} />
      <MovieList title="Top Rated" movies={movies.topRatedMovies} />
    </div>
  );
}

export default SecondaryContainer;