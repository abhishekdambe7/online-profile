import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-5 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-5xl font-semibold">Page not found.</h1>
        <p className="text-muted mt-4">
          The page you requested does not exist.
        </p>
        <Link href="/" className="button-primary mt-7">
          Back home
        </Link>
      </div>
    </main>
  );
}
