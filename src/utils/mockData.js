const generateMovies = (startId, count) => {
  const basePosters = [
    "qJ2tW6WMUDux911r6m7haRef0WH",
    "udDclJoHjfjb8Ekgsd4FDteOkCU",
    "or06FN3Dka5tukK1e9sl16pB3iy",
  ];

  return Array.from({ length: count }, (_, i) => ({
    id: startId + i,
    title: `Movie ${startId + i}`,
    overview: "Sample movie description for UI testing.",
    poster_path: `https://image.tmdb.org/t/p/w500/${
      basePosters[i % basePosters.length]
    }.jpg`,
    trailer:
      i % 2 === 0
        ? "https://www.w3schools.com/html/mov_bbb.mp4"
        : "https://www.w3schools.com/html/movie.mp4",
  }));
};

export const nowPlaying = generateMovies(1, 20);
export const popular = generateMovies(101, 20);
export const topRated = generateMovies(201, 20);