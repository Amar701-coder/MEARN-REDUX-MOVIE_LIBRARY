import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../redux/slices/favoriteSlice";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.favorites);
  const isFavorite = favorites.some((fav) => fav.id === movie.id);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
      <img src={movie.poster} alt={movie.title} className="w-full h-64 object-cover" />
      <div className="p-4">
        <h2 className="text-lg font-bold">{movie.title}</h2>
        <p className="text-gray-600">{movie.genre} • ⭐ {movie.rating}</p>
        <div className="flex justify-between items-center mt-3">
          <Link
            to={`/movies/${movie.id}`}
            className="text-blue-600 hover:underline"
          >
            Details
          </Link>
          <button
            onClick={() => isFavorite ? dispatch(removeFavorite(movie.id)) : dispatch(addFavorite(movie))}
            className={`px-3 py-1 rounded ${isFavorite ? "bg-red-500 text-white" : "bg-yellow-400"}`}
          >
            {isFavorite ? "Remove" : "Favorite"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
