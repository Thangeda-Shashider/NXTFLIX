import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import MovieDetails from "./pages/MovieDetails";
import WatchLater from "./pages/WatchLater";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

       <Route path="/" element={<ProtectedRoute> <Home /> </ProtectedRoute>}/>

        <Route path="/movies/:id" element={<MovieDetails />} />

        <Route path="/watch-later" element={<WatchLater />} />

        <Route path="/not-found" element={<NotFound />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;