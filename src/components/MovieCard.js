import { useState} from "react";

function MovieCard({ movie }) {
  const [showVideo, setShowVideo] = useState(false);
  let timer;

  const handleMouseEnter = () => {
    timer = setTimeout(() => {
      setShowVideo(true);
    }, 500); // delay (Netflix style)
  };

  const handleMouseLeave = () => {
    clearTimeout(timer);
    setShowVideo(false);
  };

  return (
    <div
      className="movie-card"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {showVideo ? (
        <video
          src={movie.trailer}
          autoPlay
          muted
          loop
          className="video-preview"
        />
      ) : (
        <img src={movie.poster_path} alt={movie.title} />
      )}
    </div>
  );
}

export default MovieCard;