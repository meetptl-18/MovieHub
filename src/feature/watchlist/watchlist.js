import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  watchList: [],
};
const watchListSlice = createSlice({
  name: "watchlist",
  initialState,
  reducers: {
    addWatchList: (state, action) => {
      state.watchList.push(action.payload);
    },
    removeWatchList: (state, action) => {
  state.watchList = state.watchList.filter(
    (movie) => movie.id !== action.payload
  );
}
  },
});
export const { addWatchList, removeWatchList } = watchListSlice.actions;
export default watchListSlice.reducer;
