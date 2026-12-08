import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/6 px-5 py-8">
      <div className="text-muted mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm sm:flex-row">
        <p>
          © 2026 {profile.name}
        </p>
        <p>Built with Next.js, TypeScript & Tailwind</p>
      </div>
    </footer>
  );
}
