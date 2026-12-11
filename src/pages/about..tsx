import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { FaGithub, FaGraduationCap, FaUniversity } from "react-icons/fa";

import myPic from "../assets/myPic6.jpg";

/* ---------- Data ---------- */

const sentences: string[] = [
  "I'm a Computer Engineering student.",
  "I have a strong interest in software engineering.",
  "Started out learning the basics of Software development.",
  "Now exploring systems and tools that scale.",
  "Driven by the goal of becoming a software engineer.",
  "Focused on building website, desktop and mobile applications.",
  "Passionate about solving real-world problems.",
];

type TimelineItem = {
  label: string;
  title: string;
  text: string;
  current?: boolean;
};

const timeline: TimelineItem[] = [
  {
    label: "Starting point",
    title: "Web development basics",
    text: "Started learning how websites are built and developed a strong interest in software engineering.",
  },
  {
    label: "Current focus",
    title: "Computer Engineering",
    text: "Studying for a Bachelor of Science in Computer Engineering at the University of Southern Mindanao.",
    current: true,
  },
  {
    label: "Exploring next",
    title: "Systems and scalable tools",
    text: "Exploring systems and tools that scale while building websites and applications.",
  },
  {
    label: "Future goal",
    title: "Software engineer",
    text: "Working toward solving real-world problems through thoughtful software.",
  },
];





const grainImage =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.55'/></svg>\")";

const ringStyles = `
@keyframes ringSpinCW {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
@keyframes ringSpinCCW {
  from { transform: rotate(0deg); }
  to   { transform: rotate(-360deg); }
}
.ring-spin-cw {
  animation: ringSpinCW 4s cubic-bezier(0.05, 0.8, 0.25, 1) infinite;
}
.ring-spin-ccw {
  animation: ringSpinCCW 6s cubic-bezier(0.05, 0.8, 0.25, 1) infinite;
}
@media (prefers-reduced-motion: reduce) {
  .ring-spin-cw,
  .ring-spin-ccw {
    animation: none;
  }
}

.angle-card {
  --c: 22px;
  --s: 8px;
  --c1: calc(var(--c) - 1.76px);
  --s1: calc(var(--s) - 1.76px);
  --c2: calc(var(--c) - 4.1px);
  --s2: calc(var(--s) - 4.1px);
  --c3: calc(var(--c2) + 0.83px);
  --s3: calc(var(--s2) + 0.83px);
  position: relative;
  isolation: isolate;
  background: linear-gradient(
    135deg,
    #f4f6ff 0%, #f4f6ff 14%,
    #3b4fd8 14%, #3b4fd8 86%,
    #f4f6ff 86%, #f4f6ff 100%
  );
  clip-path: polygon(
    var(--c) 0,
    calc(100% - var(--s)) 0,
    100% var(--s),
    100% calc(100% - var(--c)),
    calc(100% - var(--c)) 100%,
    var(--s) 100%,
    0 calc(100% - var(--s)),
    0 var(--c)
  );
}
.angle-card-sm {
  --c: 12px;
  --s: 5px;
}
.angle-card::before,
.angle-card::after {
  content: "";
  position: absolute;
  z-index: -1;
  pointer-events: none;
}
.angle-card::before {
  inset: 3px;
  background: #0a1245;
  transition: background-color 0.2s ease;
  clip-path: polygon(
    var(--c1) 0,
    calc(100% - var(--s1)) 0,
    100% var(--s1),
    100% calc(100% - var(--c1)),
    calc(100% - var(--c1)) 100%,
    var(--s1) 100%,
    0 calc(100% - var(--s1)),
    0 var(--c1)
  );
}
.angle-card::after {
  inset: 7px;
  background: #3b4fd8;
  clip-path: polygon(
    evenodd,
    var(--c2) 0,
    calc(100% - var(--s2)) 0,
    100% var(--s2),
    100% calc(100% - var(--c2)),
    calc(100% - var(--c2)) 100%,
    var(--s2) 100%,
    0 calc(100% - var(--s2)),
    0 var(--c2),
    var(--c2) 0,
    var(--c3) 2px,
    calc(100% - var(--s3)) 2px,
    calc(100% - 2px) var(--s3),
    calc(100% - 2px) calc(100% - var(--c3)),
    calc(100% - var(--c3)) calc(100% - 2px),
    var(--s3) calc(100% - 2px),
    2px calc(100% - var(--s3)),
    2px var(--c3),
    var(--c3) 2px,
    var(--c2) 0
  );
}
.angle-card-hover:hover::before {
  background: #11209a;
}
`;

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="mb-6">
      <h2 className="m-0 text-[1.5rem] font-extrabold tracking-[0.01em] text-[#f4f6ff]">
        {children}
      </h2>
      <span
        className="mt-3 block h-[3px] w-[70px] rounded-[2px] bg-[image:linear-gradient(90deg,#f4f6ff,#3b4fd8)]"
        aria-hidden="true"
      ></span>
    </div>
  );
}

/* ---------- Swinging school ID ---------- */

function SchoolId() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const swingRef = useRef<HTMLDivElement>(null);
  const phys = useRef({ angle: 0.38, vel: 0, dragging: false, lastT: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      phys.current.angle = 0;
    }
    let raf = 0;
    let prev = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.032);
      prev = now;
      const p = phys.current;

      if (!p.dragging) {
        const acc = -26 * Math.sin(p.angle) - 1.1 * p.vel;
        p.vel += acc * dt;
        p.angle += p.vel * dt;
        if (Math.abs(p.angle) < 0.0005 && Math.abs(p.vel) < 0.0005) {
          p.angle = 0;
          p.vel = 0;
        }
      }
      if (swingRef.current) {
        swingRef.current.style.transform = `rotate(${p.angle}rad)`;
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const angleFromPointer = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = wrapRef.current!.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - rect.top;
    const a = Math.atan2(-dx, Math.max(dy, 40));
    return Math.max(-1.2, Math.min(1.2, a));
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a")) return;
    const p = phys.current;
    p.dragging = true;
    p.vel = 0;
    p.lastT = e.timeStamp;
    e.currentTarget.setPointerCapture(e.pointerId);
    p.angle = angleFromPointer(e);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = phys.current;
    if (!p.dragging) return;
    const next = angleFromPointer(e);
    const dt = Math.max((e.timeStamp - p.lastT) / 1000, 0.001);
    const v = (next - p.angle) / dt;
    p.vel = Math.max(-12, Math.min(12, p.vel * 0.6 + v * 0.4));
    p.angle = next;
    p.lastT = e.timeStamp;
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = phys.current;
    if (!p.dragging) return;
    p.dragging = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={wrapRef}
        className="relative w-[min(340px,calc(100vw-3rem))] cursor-grab touch-none select-none active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div
          ref={swingRef}
          className="flex flex-col items-center will-change-transform"
          style={{ transformOrigin: "50% 0" }}
        >
          {/* Anchor cap */}
          <span
            className="block h-[10px] w-[64px] rounded-b-md bg-[linear-gradient(180deg,#f4f6ff,#8f9cf0)]"
            aria-hidden="true"
          ></span>

          {/* Lanyard strap */}
          <div
            className="relative h-[140px] w-[46px] border-x border-[#1a2aa0]
                       bg-[repeating-linear-gradient(45deg,#2a3fd0_0,#2a3fd0_2px,#3b4fd8_2px,#3b4fd8_4px)]"
            aria-hidden="true"
          >
            <span className="absolute bottom-0 left-0 h-[34px] w-full bg-[linear-gradient(180deg,rgba(5,10,46,0)_0%,rgba(5,10,46,0.45)_100%)]"></span>
            <span className="absolute bottom-[34px] left-0 h-[2px] w-full bg-[rgba(5,10,46,0.5)]"></span>
          </div>

          {/* Metal clip */}
          <svg
            className="relative z-[2] -mb-[37px] drop-shadow-[0_3px_3px_rgba(2,5,30,0.55)]"
            width="40"
            height="64"
            viewBox="0 0 40 64"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="idMetal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f4f6ff" />
                <stop offset="0.5" stopColor="#9aa3c7" />
                <stop offset="1" stopColor="#e6e9fa" />
              </linearGradient>
            </defs>
            <rect x="6" y="1" width="28" height="22" rx="11" fill="none" stroke="url(#idMetal)" strokeWidth="3" />
            <path d="M13 20 h14 l3 14 -4 18 h-12 l-4 -18 z" fill="url(#idMetal)" />
            <circle cx="20" cy="52" r="5" fill="none" stroke="url(#idMetal)" strokeWidth="2.5" />
          </svg>

          {/* ID card */}
          <div
            className="relative w-full overflow-hidden rounded-[22px] border border-[rgba(244,246,255,0.18)] px-6 pb-6 pt-12
                       shadow-[0_30px_60px_rgba(2,5,30,0.65)]"
            style={{
              background:
                "radial-gradient(120% 60% at 95% 30%, rgba(200,208,255,0.7) 0%, rgba(143,156,240,0.4) 30%, transparent 65%), linear-gradient(170deg, #1c2a9c 0%, #0a1245 55%, #050a2e 100%)",
            }}
          >
            {/* Grain + sheen */}
            <span
              className="pointer-events-none absolute inset-0 opacity-40 mix-blend-overlay"
              style={{ backgroundImage: grainImage }}
              aria-hidden="true"
            ></span>
            <span
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_40%,rgba(255,255,255,0.09)_50%,transparent_60%)]"
              aria-hidden="true"
            ></span>

            {/* Punch hole */}
            <span
              className="absolute left-1/2 top-[18px] h-[14px] w-[14px] -translate-x-1/2 rounded-full bg-[#050a2e] shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)]"
              aria-hidden="true"
            ></span>

            <div className="relative">
              {/* Header */}
              <div className="flex items-center justify-between text-[0.62rem] font-semibold uppercase tracking-[0.35em] text-[#f4f6ff]">
                <span>Student ID</span>
                <span>USM</span>
              </div>

              {/* Photo inside two spinning rings */}
              <div className="my-7 flex justify-center">
                <div className="relative">
                  {/* Blue ring, counter-clockwise, comet tail with glowing head */}
                  <div
                    className="ring-spin-ccw absolute -inset-[16px] rounded-full"
                    aria-hidden="true"
                  >
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background:
                          "conic-gradient(from 0deg, transparent 0deg, rgba(59,79,216,0.15) 120deg, #3b4fd8 280deg, #8f9cf0 360deg)",
                        WebkitMask:
                          "radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))",
                        mask: "radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))",
                      }}
                    ></div>
                    <span
                      className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full
                                 bg-[#8f9cf0] shadow-[0_0_10px_3px_rgba(59,79,216,0.9)]"
                    ></span>
                  </div>

                  {/* White half-arc ring, clockwise, soft glow */}
                  <div
                    className="absolute -inset-[16px] [filter:drop-shadow(0_0_6px_rgba(244,246,255,0.55))]"
                    aria-hidden="true"
                  >
                    <div
                      className="ring-spin-cw box-border h-full w-full rounded-full border-[7px] border-[#f4f6ff]
                                 [clip-path:polygon(50%_0,100%_0,100%_100%,50%_100%,50%_50%)]"
                    ></div>
                  </div>

                  <img
                    className="relative block h-[176px] w-[176px] rounded-full border-4 border-[#11209a] object-cover
                               shadow-[0_0_0_5px_rgba(4,21,137,0.64),0_16px_32px_rgba(2,5,30,0.6)]"
                    src={myPic}
                    alt="Manuel III G. Sorrosa"
                    draggable={false}
                  />
                </div>
              </div>

              {/* Name */}
              <h1 className="m-0 text-[1.6rem] font-extrabold uppercase leading-[1.08] tracking-[0.03em] text-[#f4f6ff]">
                Manuel III G. Sorrosa
              </h1>

              {/* GitHub */}
              <a
                href="https://github.com/mannekoy-hub"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#8f9cf0] bg-[rgba(5,10,46,0.55)] px-4 py-1.5 text-[0.75rem] font-semibold tracking-[0.12em] text-[#f4f6ff]
                           transition hover:border-[#f4f6ff] hover:bg-[#182b74]"
              >
                <FaGithub aria-hidden="true" className="text-sm" />
                GitHub
              </a>

              {/* Course */}
              <div className="mt-5 border-t border-[rgba(244,246,255,0.7)] pt-3">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.25em] text-[#c9d0f5]">
                    <FaGraduationCap aria-hidden="true" className="text-[0.85rem]" />
                    Course
                  </span>
                  <span className="max-w-[64%] text-right text-[0.82rem] font-extrabold uppercase leading-[1.25] text-[#f4f6ff]">
                    Bachelor of Science in Computer Engineering
                    <span className="mt-1 block text-[0.7rem] font-medium tracking-[0.15em] text-[#c9d0f5]">
                      Section-B
                    </span>
                  </span>
                </div>
              </div>

              {/* School */}
              <div className="mt-3 border-t border-[rgba(244,246,255,0.7)] pt-3">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.25em] text-[#c9d0f5]">
                    <FaUniversity aria-hidden="true" className="text-[0.85rem]" />
                    School
                  </span>
                  <span className="max-w-[64%] text-right text-[0.82rem] font-extrabold uppercase leading-[1.25] text-[#f4f6ff]">
                    University of Southern Mindanao
                  </span>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-4 flex justify-between border-t border-[rgba(244,246,255,0.7)] pt-3 text-[0.58rem] font-medium uppercase tracking-[0.2em] text-[#f4f6ff]">
                <span>Computer</span>
                <span>Engineering</span>
                <span>Student</span>
              </div>

              {/* Barcode */}
              <span
                className="mt-4 block h-5 w-full opacity-80
                           bg-[repeating-linear-gradient(90deg,#f4f6ff_0,#f4f6ff_2px,transparent_2px,transparent_4px,#f4f6ff_4px,#f4f6ff_5px,transparent_5px,transparent_8px,#f4f6ff_8px,#f4f6ff_11px,transparent_11px,transparent_13px)]"
                aria-hidden="true"
              ></span>
            </div>
          </div>
        </div>
      </div>

      <p className="m-0 mt-8 text-[0.72rem] font-medium uppercase tracking-[0.3em] text-[#8f9cf0]">
        Touch and swing the ID
      </p>
    </div>
  );
}

/* ---------- Page ---------- */
export function About() {
  const [activeTimelineIndex, setActiveTimelineIndex] = useState(() =>
    timeline.findIndex((item) => item.current),
  );

  return (
    <div
      className="relative min-h-screen box-border overflow-clip text-[#f4f6ff]
                 bg-[image:radial-gradient(ellipse_at_85%_10%,rgba(59,79,216,0.45),transparent_55%),linear-gradient(135deg,#050a2e_0%,#0a1245_55%,#11209a_100%)]
                 before:content-[''] before:absolute before:z-0 before:rounded-full before:pointer-events-none
                 before:w-[560px] before:h-[560px] before:-right-[180px] before:-bottom-[220px]
                 before:border before:border-[rgba(143,156,240,0.28)]
                 after:content-[''] after:absolute after:z-0 after:rounded-full after:pointer-events-none
                 after:w-[380px] after:h-[380px] after:-right-[90px] after:-bottom-[130px]
                 after:border after:border-[rgba(143,156,240,0.18)]"
    >
      <style>{ringStyles}</style>

      <main className="relative z-[1] mx-auto box-border w-full max-w-[1100px] px-6 pt-[88px] pb-20 sm:px-10">
        {/* ---------- ID (left) + Journey (right) ---------- */}
        <section className="motion-reveal grid grid-cols-1 items-start gap-12 md:grid-cols-[360px_1fr] md:gap-[60px]">
          <SchoolId />

          <div className="md:pt-12">
            <div
              className="border-l-[3px] border-[#3b4fd8] pl-8
                         max-[700px]:border-l-0 max-[700px]:border-t-[3px] max-[700px]:pl-0 max-[700px]:pt-6"
            >
              <div className="flex flex-col gap-2.5">
                {sentences.map((sentence) => (
                  <div
                    key={sentence}
                    className="flex items-start gap-3 text-[1.05rem] leading-[1.7] text-[#c9d0f5]
                               before:content-[''] before:mt-[0.8em] before:h-[2px] before:w-3 before:shrink-0 before:bg-[#3b4fd8]"
                  >
                    {sentence}
                  </div>
                ))}
              </div>
            </div>

            {/* ---------- Timeline ---------- */}
            <div className="mt-14">
              <SectionTitle>My Journey:</SectionTitle>
              <div className="motion-stagger ml-2 border-l-2 border-[rgba(143,156,240,0.28)]">
                {timeline.map((item, index) => (
                  <div key={item.title} className="motion-reveal relative pb-8 pl-8 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setActiveTimelineIndex(index)}
                      aria-label={`Select journey milestone: ${item.label}`}
                      aria-pressed={activeTimelineIndex === index}
                      className={
                        "absolute -left-[9px] top-1 box-border h-4 w-4 cursor-pointer appearance-none rounded-full border-2 " +
                        (activeTimelineIndex === index
                          ? "border-[#f4f6ff] bg-[#3b4fd8] shadow-[0_0_0_5px_rgba(59,79,216,0.35)]"
                          : "border-[#8f9cf0] bg-[#050a2e] hover:shadow-[0_0_0_5px_rgba(59,79,216,0.2)]") +
                        " focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4f6ff]"
                      }
                    ></button>
                    <div>
                      <span
                        className={
                          "text-[0.85rem] font-semibold " +
                          (activeTimelineIndex === index ? "text-[#f4f6ff]" : "text-[#8f9cf0]")
                        }
                      >
                        {item.label}
                      </span>
                      <h3 className="m-0 mt-1 text-[1.15rem] font-bold text-[#f4f6ff]">{item.title}</h3>
                      <p className="m-0 mt-1.5 max-w-[620px] text-[0.98rem] leading-[1.7] text-[#c9d0f5]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

  
      </main>
    </div>
  );
}