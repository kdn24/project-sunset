import "./Header.css";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="mainHeader">
      <h1>PROJECT SUNSET</h1>
      <nav>
        <Link to="/" className="nav-links">
          App
        </Link>
        <Link to="/About" className="nav-links">
          About
        </Link>
      </nav>
    </header>
  );
}

export default Header;
