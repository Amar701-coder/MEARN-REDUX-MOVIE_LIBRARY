import { useDispatch, useSelector } from "react-redux";
import { setFilterGenre } from "../redux/slices/movieSlice";

const FilterBar = () => {
  const dispatch = useDispatch();
  const filterGenre = useSelector((state) => state.movies.filterGenre);

  const genres = ["All", "Action", "Sci-Fi", "Drama", "Romance", "Animation", "Horror", "Fantasy", "Crime", "Thriller"];

  return (
    <select
      value={filterGenre}
      onChange={(e) => dispatch(setFilterGenre(e.target.value))}
      className="p-2 border rounded-lg shadow-sm"
    >
      {genres.map((genre) => (
        <option key={genre} value={genre}>{genre}</option>
      ))}
    </select>
  );
};

export default FilterBar;
