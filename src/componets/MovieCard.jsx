import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addWatchList, removeWatchList } from "../feature/watchlist/watchlist";

function MovieCard({ movie }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { watchList } = useSelector((state) => state.watchlist);

  const isInWatchList = watchList.some((item) => item.id === movie.id);

  const imageURL = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  const handleWatchList = () => {
    if (isInWatchList) {
      dispatch(removeWatchList(movie.id));
    } else {
      dispatch(addWatchList(movie));
      navigate("/watchlist");
    }
  };

  return (
    <div className="bg-zinc-900 text-white rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
      <Link to={`/movie/${movie.id}`}>
        <img
          src={imageURL}
          alt={movie.title}
          className="w-full h-80 object-cover"
        />

        <div className="p-4">
          <h2 className="font-bold text-lg line-clamp-2">{movie.title}</h2>

          <h4 className="text-sm text-gray-400 mt-2">
            Release Date: {movie.release_date}
          </h4>

          <p className="mt-2 font-semibold">
            ⭐ {movie.vote_average?.toFixed(1)}
          </p>
        </div>
      </Link>

      <button
        onClick={handleWatchList}
        className={`w-full text-white font-semibold py-3 rounded-b-xl cursor-pointer transition
          ${
            isInWatchList
              ? "bg-red-500 hover:bg-red-600"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
      >
        {isInWatchList ? "Remove from Watchlist" : "Add to Watchlist"}
      </button>
    </div>
  );
}

export default MovieCard;
