import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import MovieDetails from "./pages/MovieDetails";
import WatchLater from "./pages/WatchLater";
import NotFound from "./pages/NotFound";

import ProtectedRoute from "./components/ProtectedRoute";
import WatchLaterProvider from "./context/WatchLaterContext";

function App() {
  return (
    <BrowserRouter>
      <WatchLaterProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/movies/:id"
            element={
              <ProtectedRoute>
                <MovieDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path="/watch-later"
            element={
              <ProtectedRoute>
                <WatchLater />
              </ProtectedRoute>
            }
          />

          <Route path="/not-found" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </WatchLaterProvider>
    </BrowserRouter>
  );
}

export default App;