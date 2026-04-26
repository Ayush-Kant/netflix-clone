import { useSelector } from "react-redux";
import { useState, useEffect, useRef } from "react";
import VideoBackground from "./VideoBackground";
import VideoTitle from "./VideoTitle";
import "./MainContainer.css";

function MainContainer() {
  const movies = useSelector((store) => store.movie.nowPlayingMovies);

  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [playVideo, setPlayVideo] = useState(false);

  const hoverTimer = useRef(null);

  // ✅ Hook ALWAYS at top
  useEffect(() => {
    if (!movies) return;

    if (hover) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % movies.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [hover, movies]);

  // AFTER hooks
  if (!movies || movies.length === 0) return null;

  const movie = movies[index];

  const handleMouseEnter = () => {
    setHover(true);
    hoverTimer.current = setTimeout(() => {
      setPlayVideo(true);
    }, 1000);
  };

  const handleMouseLeave = () => {
    setHover(false);
    setPlayVideo(false);
    clearTimeout(hoverTimer.current);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % movies.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + movies.length) % movies.length);
  };

  return (
    <div
      className="main-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button className="hero-btn left" onClick={handlePrev}>◀</button>
      <button className="hero-btn right" onClick={handleNext}>▶</button>

      <div className="dots">
        {movies.map((_, i) => (
          <span
            key={i}
            className={i === index ? "dot active" : "dot"}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>

      <VideoTitle title={movie.title} overview={movie.overview} />

      <VideoBackground
        poster={movie.poster_path}
        trailer={movie.trailer}
        playVideo={playVideo}
      />
    </div>
  );
}

export default MainContainer;