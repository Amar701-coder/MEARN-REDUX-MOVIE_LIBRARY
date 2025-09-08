import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://movie-library-backend-server.onrender.com/movies";

// 🔹 Async Thunks
export const fetchMovies = createAsyncThunk("movies/fetchMovies", async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

export const fetchMovieById = createAsyncThunk("movies/fetchMovieById", async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
});

// 🔹 Slice
const movieSlice = createSlice({
  name: "movies",
  initialState: {
    movies: [],
    selectedMovie: null,
    status: "idle",
    error: null,
    searchQuery: "",
    filterGenre: "All"
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setFilterGenre: (state, action) => {
      state.filterGenre = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.movies = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(fetchMovieById.fulfilled, (state, action) => {
        state.selectedMovie = action.payload;
      });
  }
});

export const { setSearchQuery, setFilterGenre } = movieSlice.actions;
export default movieSlice.reducer;
