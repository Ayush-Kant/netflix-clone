function VideoTitle({ title, overview }) {
  return (
    <div className="video-title">
      <h1>{title}</h1>
      <p>{overview}</p>

      <div className="buttons">
        <button>▶ Play</button>
        <button>ℹ More Info</button>
      </div>
    </div>
  );
}

export default VideoTitle;