import { configureStore } from "@reduxjs/toolkit";
import movieReducer from "../feature/movie/movieSlice";
import watchListReducer from "../feature/watchlist/watchlist";

export const store = configureStore({
  reducer: {
    movies: movieReducer,
    watchlist: watchListReducer,
  },
});
