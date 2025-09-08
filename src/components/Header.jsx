import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser, faHeart } from "@fortawesome/free-regular-svg-icons";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSearchQuery, setFilterGenre } from "../redux/slices/movieSlice";
import { Link } from "react-router-dom";

const Header = () => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state) => state.movies.searchQuery);
  const filterGenre = useSelector((state) => state.movies.filterGenre);
  const genres = ["All", "Action", "Sci-Fi", "Drama", "Romance", "Animation", "Horror", "Fantasy", "Crime", "Thriller"];

  return (
    <div>
      <nav className="m-5 p-2 flex justify-between items-center bg-blue-400 rounded-2xl">
        
        {/* 🎭 Genre Filter */}
        <select
          name="Genres"
          id="genre"
          value={filterGenre}
          onChange={(e) => dispatch(setFilterGenre(e.target.value))}
          className="p-2 rounded-lg border border-gray-200"
        >
          <option value="All">All Genres</option>
          <option value="Action">Action</option>
          <option value="Thriller">Thriller</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Animation">Animation</option>
          <option value="Drama">Drama</option>
          <option value="Romance">Romance</option>
          <option value="Horror">Horror</option>
          <option value="Crime">Crime</option>
        </select>

        {/* 🔍 Search Bar */}
        <div className="border rounded-2xl flex items-center bg-white text-black">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="p-2" />
          <input
            type="text"
            placeholder="Search Movie You Want"
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            className="p-2 outline-none border-none bg-transparent"
          />
        </div>

        {/* ❤️ Favorites + 👤 Profile */}
        <div>
          <Link to="/favorites">
            <button className="mx-2">
              <FontAwesomeIcon
                icon={faHeart}
                bounce
                style={{ color: "#ef0629" }}
                className="p-1"
              />
              My List
            </button>
          </Link>
          <button className="mx-2">
            <FontAwesomeIcon
              icon={faCircleUser}
              style={{ color: "#13dd46" }}
              className="text-green-500 p-1 transition-transform duration-1000 hover:scale-150"
            />
            Profile
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Header;
