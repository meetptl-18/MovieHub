import { useEffect, useState } from "react";
import { fetchTopRatedMovies } from "../services/api";
import MovieCard from "../componets/MovieCard";

function TopRated() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getMovies = async () => {
       try {
              const data = await fetchTopRatedMovies();
              setMovies(data);
            } catch (error) {
              console.log(error);
            } finally {
              setLoading(false);
            }
    };

    getMovies();
  }, []);

  if (loading) return <h1 className="text-center mt-10">Loading...</h1>;

  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold text-center mb-6">
       Top Rated Movies
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default TopRated;