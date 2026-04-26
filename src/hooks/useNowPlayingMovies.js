import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  addNowPlayingMovies,
  addPopularMovies,
  addTopRatedMovies,
} from "../utils/movieSlice";

import { nowPlaying, popular, topRated } from "../utils/mockData";

const useNowPlayingMovies = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(addNowPlayingMovies(nowPlaying));
    dispatch(addPopularMovies(popular));
    dispatch(addTopRatedMovies(topRated));
  }, [dispatch]);
};

export default useNowPlayingMovies;