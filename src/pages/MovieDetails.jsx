import { useEffect, useState } from "react";
import { fetchMovieDetail } from "../services/api";
import { useParams } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getMovieDetails = async () => {
      try {
        const data = await fetchMovieDetail(id);
        setMovie(data);
      } catch (error) {
        setError("Something went wrong");
      }
    };

    getMovieDetails();
  }, [id]);

  if (error) return <h1 className="text-center text-red-500 mt-10">{error}</h1>;

  if (!movie) return <h1 className="text-center text-2xl mt-10">Loading...</h1>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Backdrop */}
      {movie.backdrop_path && (
        <img
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          alt={movie.title}
          className="w-full h-80 md:h-96 object-cover rounded-xl shadow-lg"
        />
      )}

      {/* Poster + Info */}
      <div className="flex flex-col md:flex-row gap-8 mt-8">
        {/* Poster */}
        <div className="flex justify-center">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-64 rounded-xl shadow-lg"
          />
        </div>

        {/* Movie Info */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>

          {/* Genres */}
          <div className="flex flex-wrap gap-2 mb-4">
            {movie.genres.map((genre) => (
              <span
                key={genre.id}
                className="px-3 py-1 bg-gray-200 rounded-full text-sm font-medium"
              >
                {genre.name}
              </span>
            ))}
          </div>

          <div className="space-y-3 text-lg">
            <p>
              <span className="font-semibold">⭐ Rating:</span>{" "}
              {movie.vote_average.toFixed(1)}
            </p>

            <p>
              <span className="font-semibold">📅 Release Date:</span>{" "}
              {movie.release_date}
            </p>

            <p>
              <span className="font-semibold">⏱ Runtime:</span> {movie.runtime}{" "}
              min
            </p>

            <p>
              <span className="font-semibold">🌍 Language:</span>{" "}
              {movie.original_language.toUpperCase()}
            </p>

            <p>
              <span className="font-semibold">🔥 Popularity:</span>{" "}
              {Math.round(movie.popularity)}
            </p>
          </div>
        </div>
      </div>

      {/* Overview */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-3">Overview</h2>

        <p className="text-gray-700 leading-relaxed">{movie.overview}</p>
      </div>
    </div>
  );
}

export default MovieDetails;
