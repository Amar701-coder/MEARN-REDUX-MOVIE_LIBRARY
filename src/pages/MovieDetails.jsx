import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovieById } from "../redux/slices/movieSlice";
import { useParams } from "react-router-dom";

const MovieDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedMovie } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchMovieById(id));
  }, [id, dispatch]);

  if (!selectedMovie) return <p className="text-center">Loading movie...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <img src={selectedMovie.poster} alt={selectedMovie.title} className="w-full h-96 object-cover rounded" />
      <h1 className="text-2xl font-bold mt-4">{selectedMovie.title}</h1>
      <p className="text-gray-600">{selectedMovie.genre} • ⭐ {selectedMovie.rating}</p>
      <p className="mt-3">Release Year: {selectedMovie.year}</p>
    </div>
  );
};

export default MovieDetails;
