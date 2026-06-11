import { useSelector, useDispatch } from "react-redux";
import { removeWatchList } from "../feature/watchlist/watchlist";
import { Link } from "react-router-dom";
import MovieCard from "../componets/MovieCard";

function MovieWatchList() {
  const { watchList } = useSelector((state) => state.watchlist);
  const dispatch = useDispatch();

  return (
    <>
     

     <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
  {watchList.map((movie) => (
    <MovieCard key={movie.id} movie={movie} />
  ))}
</div>
    </>
  );
}

export default MovieWatchList;