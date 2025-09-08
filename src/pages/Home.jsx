// import SearchBar from "../components/SearchBar";
// import FilterBar from "../components/FilterBar";
import MovieList from "../components/MovieList";

const Home = () => {
  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        {/* <SearchBar />
        <FilterBar /> */}
      </div>
      <MovieList />
    </div>
  );
};

export default Home;
