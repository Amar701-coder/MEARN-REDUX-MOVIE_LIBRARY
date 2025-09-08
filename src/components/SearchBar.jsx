import { useDispatch, useSelector } from "react-redux";
import { setSearchQuery } from "../redux/slices/movieSlice";

const SearchBar = () => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state) => state.movies.searchQuery);

  return (
    <input
      type="text"
      value={searchQuery}
      onChange={(e) => dispatch(setSearchQuery(e.target.value))}
      placeholder="🔍 Search movies..."
      className="w-full p-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-yellow-500"
    />
  );
};

export default SearchBar;
