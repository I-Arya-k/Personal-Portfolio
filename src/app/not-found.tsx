import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="wrap">
        <div className="crumbs mono">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>404</span>
        </div>

        <h1 className="page-title">
          Page <em>Not Found</em>
        </h1>

        <p className="page-sub">
          The page you requested does not exist. Return to the main portfolio page to view all
          sections and interactive project cards.
        </p>

        <div className="mt-8">
          <Link href="/" className="btn p">
            Back Home →
          </Link>
        </div>
      </div>
    </section>
  );
}
