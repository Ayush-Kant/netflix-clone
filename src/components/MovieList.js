import MovieCard from "./MovieCard";

function MovieList({ title, movies }) {
  if (!movies) return null;

  return (
    <div className="movie-list">
      <h2>{title}</h2>

      <div className="movie-row">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default MovieList;