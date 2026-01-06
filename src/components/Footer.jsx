import "../../css/utilities.css";
export default function Footer() {
  return (
    <footer className="footer text-light bg-dark py-5">
      <div className="container grid">
        <div>
          <h1>Roommate</h1>
          <p>Created by Ky Nguyen</p>
        </div>
        <div></div>
        <div className="social">
          <a href="#">
            <i className="fab fa-github fa-2x"></i>
          </a>
          <a href="#">
            <i className="fab fa-facebook fa-2x"></i>
          </a>
          <a href="#">
            <i className="fab fa-instagram fa-2x"></i>
          </a>
          <a href="#">
            <i className="fab fa-linkedin fa-2x"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
