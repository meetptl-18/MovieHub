import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  movies: [],
  loading: false,
  error: "",
};

export const movieSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    setMovies: (state, action) => {
      state.movies = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { setMovies, setError, setLoading } = movieSlice.actions;
export default movieSlice.reducer;
