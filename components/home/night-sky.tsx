import type { CSSProperties } from "react";

// Seeded rather than random, so the sky is the same on every render.
function scatterStars(count: number) {
  let seed = 11;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  return Array.from({ length: count }, () => ({
    cx: Math.round(next() * 1600),
    cy: Math.round(next() * 1000),
    // Cubed so most stars are faint and only a few are bright.
    brightness: next() ** 3,
  }));
}

const STARS = scatterStars(110);

// `left` and `top` are where the head starts. `every` is the full cycle; the
// fall itself takes about a sixth of it.
const FALLING_STARS = [
  { left: "72%", top: "6%", length: 190, every: "7s", delay: "0.5s" },
  { left: "108%", top: "60%", length: 220, every: "9s", delay: "1.6s" },
  { left: "48%", top: "8%", length: 150, every: "8s", delay: "2.8s" },
  { left: "100%", top: "4%", length: 230, every: "8.5s", delay: "3.9s" },
  { left: "66%", top: "50%", length: 170, every: "10s", delay: "5s" },
  { left: "30%", top: "9%", length: 140, every: "9.5s", delay: "6.2s" },
  { left: "84%", top: "70%", length: 180, every: "11s", delay: "7.4s" },
];

/** Decorative night sky: still stars and a few falling ones. */
export default function NightSky() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-[#0b1038] via-[#1d2a6d] to-[#5a6cba]"
    >
      <svg
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full mask-linear-[to_bottom,#000_45%,transparent_95%]"
      >
        {STARS.map(({ cx, cy, brightness }) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r={0.8 + brightness * 1.6}
            fill="#fff"
            opacity={0.35 + brightness * 0.65}
          />
        ))}
      </svg>

      {FALLING_STARS.map(({ left, top, length, every, delay }) => (
        <span
          key={left}
          className="falling-star absolute h-[3px] rounded-full bg-linear-to-r from-transparent to-white"
          style={
            {
              left,
              top,
              width: length,
              marginLeft: -length,
              "--every": every,
              "--delay": delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Full moon with a soft glow. Decorative; the caller sets position and size. */
export function Moon({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute aspect-square ${className}`}
    >
      <div className="absolute -inset-[60%] bg-[radial-gradient(closest-side,rgb(214_224_255/0.5)_40%,rgb(160_180_255/0.16)_65%,transparent)]" />
      <svg viewBox="0 0 400 400" className="relative block size-full">
        <defs>
          <radialGradient id="moon-surface" cx="0.36" cy="0.32" r="0.78">
            <stop offset="0" stopColor="#fffdf3" />
            <stop offset="0.55" stopColor="#f8efd3" />
            <stop offset="1" stopColor="#cfc6d2" />
          </radialGradient>
          <clipPath id="moon-disc">
            <circle cx="200" cy="200" r="199" />
          </clipPath>
          <filter id="moon-soften" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>
        <circle cx="200" cy="200" r="199" fill="url(#moon-surface)" />
        <g clipPath="url(#moon-disc)">
          {/* The dark plains, roughly where the real ones are */}
          <g filter="url(#moon-soften)" fill="#b3abc4" opacity="0.45">
            <ellipse cx="140" cy="116" rx="56" ry="46" />
            <ellipse cx="226" cy="112" rx="34" ry="30" />
            <ellipse cx="268" cy="162" rx="42" ry="34" />
            <ellipse cx="310" cy="216" rx="22" ry="32" />
            <ellipse cx="334" cy="122" rx="17" ry="14" />
            <ellipse cx="86" cy="196" rx="42" ry="70" />
            <ellipse cx="156" cy="262" rx="46" ry="30" />
            <ellipse cx="100" cy="290" rx="22" ry="20" />
          </g>
          {/* Bright craters */}
          <g fill="#fffdf3" opacity="0.75">
            <circle cx="214" cy="336" r="9" />
            <circle cx="138" cy="198" r="7" />
            <circle cx="72" cy="168" r="4" />
            <circle cx="286" cy="296" r="5" />
          </g>
        </g>
      </svg>
    </div>
  );
}
