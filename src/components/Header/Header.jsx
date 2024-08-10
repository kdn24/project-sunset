import "./Header.css";
import { Link } from "react-router-dom";
import logo from "./Logo-img.png";

function Header() {
  return (
    <header className="mainHeader">
      <div className="title-logo-div">
        <img src={logo} alt="logo" className="main-title-logo" />
        <h1>PROJECT SUNSET</h1>
      </div>

      <nav>
        <Link to="/" className="nav-links">
          App
        </Link>
        <Link to="/Help" className="nav-links">
          Help
        </Link>
      </nav>
    </header>
  );
}

export default Header;
