import { Link } from "react-router-dom";
import "../../css/utilities.css";

export default function Navbar() {
  return (
    <div className="navbar text-light bg-dark">
      <div className="container">
        <h5 className="logo">
          <Link to="/" className="text-decoration-none">
            ROOMMATE
          </Link>
        </h5>
        <nav>
          <ul className="d-flex list-unstyled">
            <li>
              <Link to="/">Discover</Link>
            </li>
            <li>
              <Link to="/search">Search</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/settings">Settings</Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
