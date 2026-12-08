"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-5 text-center">
      <div>
        <p className="eyebrow">Something went wrong</p>
        <h1 className="mt-3 text-4xl font-semibold">
          The page could not be loaded.
        </h1>
        <button type="button" onClick={reset} className="button-primary mt-6">
          Try again
        </button>
      </div>
    </main>
  );
}
