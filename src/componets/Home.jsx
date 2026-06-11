import { useDispatch, useSelector } from "react-redux";
import { setMovies, setError, setLoading } from "../feature/movie/movieSlice";
import { useEffect } from "react";
import MovieCard from "./MovieCard";
import { fetchTrendingMovies } from "../services/api";

function Home() {
  const { movies, loading, error } = useSelector((state) => state.movies);
  const dispatch = useDispatch();

  useEffect(() => {
    const getMovies = async () => {
      try {
        dispatch(setLoading(true));
        dispatch(setError(""));

        const data = await fetchTrendingMovies();

        dispatch(setMovies(data));
      } catch (err) {
        dispatch(setError("Something went wrong"));
      } finally {
        dispatch(setLoading(false));
      }
    };

    getMovies();
  }, []);

  if (loading) return <h1> Loading...</h1>;
  if (error) return <h1> Error</h1>;
  return (
    <>
      <div className="pt-24">
        <h1 className="text-4xl font-bold text-center my-8">Trending Movies</h1>

        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </>
  );
}
export default Home;
