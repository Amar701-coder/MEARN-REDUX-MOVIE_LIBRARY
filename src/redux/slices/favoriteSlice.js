import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://movie-library-backend-server.onrender.com/favorites";

//  Async Thunks
export const fetchFavorites = createAsyncThunk("favorites/fetchFavorites", async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

export const addFavorite = createAsyncThunk("favorites/addFavorite", async (movie) => {
  const response = await axios.post(API_URL, movie);
  return response.data;
});

export const removeFavorite = createAsyncThunk("favorites/removeFavorite", async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});

// 🔹 Slice
const favoriteSlice = createSlice({
  name: "favorites",
  initialState: {
    favorites: [],
    status: "idle",
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavorites.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchFavorites.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.favorites = action.payload;
      })
      .addCase(fetchFavorites.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(addFavorite.fulfilled, (state, action) => {
        state.favorites.push(action.payload);
      })
      .addCase(removeFavorite.fulfilled, (state, action) => {
        state.favorites = state.favorites.filter((fav) => fav.id !== action.payload);
      });
  }
});

export default favoriteSlice.reducer;
