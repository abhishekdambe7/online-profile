export default function Loading() {
  return (
    <div
      className="flex min-h-screen items-center justify-center"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="border-muted border-t-accent h-8 w-8 animate-spin rounded-full border-2" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
