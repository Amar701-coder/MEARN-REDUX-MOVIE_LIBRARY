import { configureStore } from "@reduxjs/toolkit";
import movieReducer from "./slices/movieSlice";
import favoriteReducer from "./slices/favoriteSlice";

const store = configureStore({
  reducer: {
    movies: movieReducer,
    favorites: favoriteReducer
  }
});

export default store;
