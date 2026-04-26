function VideoBackground({ poster, trailer, playVideo }) {
  return (
    <div className="video-bg fade">
      {playVideo ? (
        <video
          src={trailer}
          autoPlay
          muted
          loop
          className="video"
        />
      ) : (
        <img src={poster} alt="background" />
      )}
    </div>
  );
}

export default VideoBackground;