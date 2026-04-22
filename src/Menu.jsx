import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

export function Menu() {
  const { token, setToken } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    setToken("");
    navigate("/");
  };

  return (
    <nav className="navbar is-primary mb-4" role="navigation" aria-label="main navigation">
      <div className="navbar-brand">
        <Link className="navbar-item" to="/">
          <h1 className="title is-4 has-text-white">PokemonAPI</h1>
        </Link>
      </div>

      <div className="navbar-menu is-active">
        <div className="navbar-start">
          <Link className="navbar-item" to="/">
            Home
          </Link>
          
          {token ? (
            <>
              <Link className="navbar-item" to="/favorites">
                Favorites
              </Link>
            </>
          ) : (
            <>
              <Link className="navbar-item" to="/login">
                Login
              </Link>
              <Link className="navbar-item" to="/signup">
                Sign Up
              </Link>
            </>
          )}
        </div>

        {token && (
          <div className="navbar-end">
            <div className="navbar-item">
              <button className="button is-light" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}