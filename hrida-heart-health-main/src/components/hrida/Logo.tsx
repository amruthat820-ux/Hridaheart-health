import { Link } from "@tanstack/react-router";

export function Logo({ size = 36 }: { size?: number }) {
  return (
    <Link to="/" className="flex items-center gap-2 group">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 48 48" className="animate-pulse-heart drop-shadow-[0_4px_12px_rgba(220,60,80,0.35)]">
          <defs>
            <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.72 0.2 22)" />
              <stop offset="100%" stopColor="oklch(0.55 0.24 18)" />
            </linearGradient>
          </defs>
          <path
            d="M24 42s-15-8.5-15-21a9 9 0 0 1 15-6.7A9 9 0 0 1 39 21c0 12.5-15 21-15 21z"
            fill="url(#hg)"
          />
          <polyline
            points="8,26 17,26 20,18 24,32 28,22 31,26 40,26"
            fill="none"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span className="text-xl font-bold tracking-tight">
        Hrida
      </span>
    </Link>
  );
}
