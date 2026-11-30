import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";

export function NotFound() {
  return (
    <>
      <PageMeta title="Page Not Found" description="The page you are looking for does not exist." />
      <div className="mx-auto flex min-h-[62vh] max-w-site flex-col items-center justify-center px-5 py-20 text-center">
        <p className="text-[92px] font-medium leading-none tracking-[-0.04em] md:text-[150px]">404</p>
        <h1 className="mt-2 text-[15px] font-medium uppercase tracking-label">
          This page has left the atelier
        </h1>
        <p className="mt-3 max-w-[380px] text-[12px] leading-relaxed text-muted">
          The page you are looking for may have moved, or the link may be out of date. Let us guide
          you back to the collection.
        </p>
        <div className="mt-8 flex flex-col gap-2 sm:flex-row">
          <Link to="/shop" className="btn-primary">
            Shop now
          </Link>
          <Link to="/" className="btn-secondary">
            Back to home
          </Link>
        </div>
      </div>
    </>
  );
}
