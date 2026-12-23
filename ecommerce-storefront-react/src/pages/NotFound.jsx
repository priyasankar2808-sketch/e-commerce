import { Link } from "react-router-dom";

export default function NotFound() {
  return <div className="not-found"><p className="eyebrow">404 ERROR</p><h1>Oops! Page not found.</h1><p>The page you’re looking for may have moved or doesn’t exist.</p><Link to="/" className="button button-primary">Back to shop</Link></div>;
}