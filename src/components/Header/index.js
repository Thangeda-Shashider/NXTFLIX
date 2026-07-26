import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove("jwt_token");
    navigate("/login");
  };

  return (
    <header className="header">
      <h2>NXTFLIX</h2>

      <nav>
        <Link to="/">Home</Link>{" "}
        <Link to="/watch-later">Watch Later</Link>
      </nav>

      <button onClick={handleLogout}>Logout</button>
    </header>
  );
};

export default Header;