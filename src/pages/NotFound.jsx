import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container not-found-inner">
        <p className="not-found-code">404</p>
        <h1>
          This page drifted <span className="gold">away.</span>
        </h1>
        <p className="page-lead">
          The page you're looking for doesn't exist or has moved. Let's get you back on track.
        </p>
        <div className="hero-actions">
          <Link to="/" className="btn btn-navy">
            Back to home <Icon name="arrow" size={16} />
          </Link>
          <Link to="/contact" className="btn btn-outline">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
