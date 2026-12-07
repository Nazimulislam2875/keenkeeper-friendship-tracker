import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <p className="not-found__code" aria-hidden="true">404</p>
      <h1 className="not-found__title" id="not-found-title">Page not found</h1>
      <p className="not-found__description">
        This page may have moved, or the address may be incorrect. Head back home to find your friends.
      </p>
      <Link className="not-found__link" to="/">Back to Home</Link>
    </section>
  );
}
