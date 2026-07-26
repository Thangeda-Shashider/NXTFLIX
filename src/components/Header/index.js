import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import "./index.css";
import { useContext } from "react";
import { WatchLaterContext } from "../../context/WatchLaterContext";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove("jwt_token");
    navigate("/login");
  };
  const { watchLaterMovies } = useContext(WatchLaterContext);
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">NXTFLIX</h1>

        <nav className="nav-links">
          <Link to="/">Home</Link>

          <Link to="/watch-later" className="watch-link">
            Watch Later

            {watchLaterMovies.length > 0 && (
              <span className="watch-count">
            {watchLaterMovies.length}
          </span>
  )}
</Link>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;