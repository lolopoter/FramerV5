import Particles from "./ui/Particles";

const FOOTER_LINKS = [
  { label: "Our Impact", href: "#impact" },
  { label: "Programs", href: "#programs" },
  { label: "How it works", href: "#how-it-works" },
];

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg,#c6a4e4 0%,#a274e2 24%,#7c4fd6 46%,#4f2fb6 70%,#241f8f 100%)",
      }}
    >
      <div className="border-t border-white/15" />
      <Particles className="z-0" count={60} seed={23} color="rgba(255,255,255,0.85)" />

      <div className="container-x relative z-10 pt-16">
        {/* top row */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <nav className="flex flex-wrap gap-7">
            {FOOTER_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-[15px] font-medium text-white/85 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-white/30 text-white transition-colors hover:bg-white/10"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* meta row */}
        <div className="mt-10 flex flex-col gap-2 text-[14px] text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026</span>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-8">
            <span>
              Made by <span className="text-white/90">Benjamin</span>
            </span>
            <a href="mailto:benjaminstanly07@gmail.com" className="hover:text-white">
              benjaminstanly07@gmail.com
            </a>
          </div>
        </div>

        {/* big wordmark */}
        <div className="relative mt-8 overflow-hidden">
          <div className="pointer-events-none absolute left-1/2 top-1 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-white shadow-[0_0_30px_rgba(255,255,255,0.7)] sm:h-5 sm:w-5" />
          <h2
            className="font-brand select-none text-center font-extrabold leading-[0.78] tracking-[-0.04em]"
            style={{
              fontSize: "clamp(42px, 13.8vw, 204px)",
              marginBottom: "-0.08em",
              background:
                "linear-gradient(180deg,#ffffff 34%,#ffffff 60%,rgba(255,255,255,0.14) 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Luminae
          </h2>
        </div>
      </div>
    </footer>
  );
}

const SOCIALS = [
  {
    label: "X",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.78-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1.2" className="fill-current stroke-none" />
      </svg>
    ),
  },
];
