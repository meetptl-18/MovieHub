import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { fetchSearchMovies } from "../services/api";
import MovieCard from "../componets/MovieCard";

function SearchResult() {
  const { query } = useParams();

  const [movie, setMovie] = useState([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getSearchMovies = async () => {
      try {
        const data = await fetchSearchMovies(query);
        setMovie(data);
      } catch (error) {
        setErr("Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    getSearchMovies();
  }, [query]);

  if (loading)
    return <h1 className="text-center text-3xl font-bold mt-20">Loading...</h1>;

  if (err)
    return <h1 className="text-center text-red-500 text-2xl mt-20">{err}</h1>;

  return (
    <div className="min-h-screen px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-2">Search Results</h1>

      <p className="text-center text-gray-500 mb-8">Results for "{query}"</p>

      {movie.length === 0 ? (
        <h2 className="text-center text-xl mt-10">No movies found</h2>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {movie.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchResult;
