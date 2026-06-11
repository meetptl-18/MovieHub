import { Provider } from "react-redux";
import { store } from "./app/store";
import Home from "./componets/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MovieDetails from "./pages/MovieDetails";
import SearchResult from "./pages/SearchResult";
import MovieWatchList from "./pages/MovieWatchList";
import Popular from "./pages/Popular";
import TopRated from "./pages/TopRated";
import Upcoming from "./pages/Upcoming";

import Navbar from "./componets/NavBar";

function Layout() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/popular" element={<Popular />} />
        <Route path="/toprated" element={<TopRated />} />
        <Route path="/upcoming" element={<Upcoming />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/search/:query" element={<SearchResult />} />
        <Route path="/watchlist" element={<MovieWatchList />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </Provider>
  );
}

export default App;