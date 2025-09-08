import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchFavorites } from "../redux/slices/favoriteSlice";
import MovieCard from "../components/MovieCard";

const Favorites = () => {
  const dispatch = useDispatch();
  const { favorites, status } = useSelector((state) => state.favorites);

  useEffect(() => {
    dispatch(fetchFavorites());
  }, [dispatch]);

  if (status === "loading") return <p className="text-center">Loading favorites...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⭐ My Favorites</h1>
      {favorites.length === 0 ? (
        <p className="text-gray-500">No favorites yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
