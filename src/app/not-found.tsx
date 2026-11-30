import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-32 text-center">
      <h1 className="font-display text-5xl text-ink">Page not found</h1>
      <p className="mt-4">The page you are looking for does not exist or has moved.</p>
      <Link href="/" className="btn btn-solid mt-8">
        Back to Home
      </Link>
    </section>
  );
}
