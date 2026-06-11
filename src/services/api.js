import axios from 'axios'
const VITE_API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const fetchMovieDetail=async(id)=>{
    const response=await axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${VITE_API_KEY}`)
    return response.data
}
   
export const fetchSearchMovies=async(input)=>{
    const response=await axios.get(`https://api.themoviedb.org/3/search/movie?api_key=${VITE_API_KEY}&query=${input}`)
    return response.data.results;
}

export const fetchTrendingMovies=async()=>{
        const response=await axios.get(`https://api.themoviedb.org/3/trending/movie/day?api_key=${VITE_API_KEY}`)   
        return response.data.results;
}

export const fetchPopularMovies=async()=>{
    const response=await axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=${VITE_API_KEY}`)
    return response.data.results;
}

export const fetchTopRatedMovies=async()=>{
    const response=await axios.get(`https://api.themoviedb.org/3/movie/top_rated?api_key=${VITE_API_KEY}`)
     return response.data.results;
}

export const fetchUpcomingMovies=async()=>{
    const response=await axios.get(`https://api.themoviedb.org/3/movie/upcoming?api_key=${VITE_API_KEY}`)
    return response.data.results;
}