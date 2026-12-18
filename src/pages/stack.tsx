import {
  Children,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { FaChevronLeft, FaChevronRight, FaPause, FaPlay } from "react-icons/fa";
import { SiGithubcopilot } from "react-icons/si";

type StackItem = {
  name: string;
  description: string;
  icon?: string;
  badge?: string;
};

type StackGroup = {
  title: string;
  items: StackItem[];
};

const cardStyles = `
.angle-card {
  --c: 22px;
  --s: 8px;
  --t: 2px;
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
    var(--c3) var(--t),
    calc(100% - var(--s3)) var(--t),
    calc(100% - var(--t)) var(--s3),
    calc(100% - var(--t)) calc(100% - var(--c3)),
    calc(100% - var(--c3)) calc(100% - var(--t)),
    var(--s3) calc(100% - var(--t)),
    var(--t) calc(100% - var(--s3)),
    var(--t) var(--c3),
    var(--c3) var(--t),
    var(--c2) 0
  );
}
.angle-card-hover:hover::before {
  background: #11209a;
}

/* Small tool and AI cards: thinner border.
   Two classes in the selector so these rules beat any other .angle-card styles on the page. */
.angle-card.angle-card-sm {
  --t: 1px;
  --c1: calc(var(--c) - 0.59px);
  --s1: calc(var(--s) - 0.59px);
  --c2: calc(var(--c) - 1.76px);
  --s2: calc(var(--s) - 1.76px);
  --c3: calc(var(--c2) + 0.41px);
  --s3: calc(var(--s2) + 0.41px);
}
.angle-card.angle-card-sm::before {
  inset: 1px;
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
.angle-card.angle-card-sm::after {
  inset: 3px;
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
    var(--c3) var(--t),
    calc(100% - var(--s3)) var(--t),
    calc(100% - var(--t)) var(--s3),
    calc(100% - var(--t)) calc(100% - var(--c3)),
    calc(100% - var(--c3)) calc(100% - var(--t)),
    var(--s3) calc(100% - var(--t)),
    var(--t) calc(100% - var(--s3)),
    var(--t) var(--c3),
    var(--c3) var(--t),
    var(--c2) 0
  );
}
`;

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="mb-12">
      <div className="border-l-[8px] border-[#f4f6ff] pl-5">
        <h2 className="m-0 text-[clamp(1.8rem,4.5vw,3rem)] font-extrabold uppercase leading-[1.05] tracking-[0.02em] text-[#f4f6ff]">
          {children}
        </h2>
      </div>
      <span
        className="mt-6 block h-[2px] w-full bg-[image:linear-gradient(90deg,#f4f6ff,#3b4fd8_45%,transparent)]"
        aria-hidden="true"
      ></span>
    </div>
  );
}

const arrowClass =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#3b4fd8] bg-[#0a1245] " +
  "text-xs text-[#f4f6ff] cursor-pointer transition duration-200 ease-in " +
  "hover:bg-[#11209a] hover:border-[#8f9cf0] " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f9cf0] " +
  "disabled:pointer-events-none disabled:opacity-30";

/* ------------------------------------------------------------------ */
/* 3D ring carousel                                                    */
/* ------------------------------------------------------------------ */

const AUTO_SPEED = 8; // degrees per second -> one full turn every 45s
const SNAP_MS = 800; // duration of arrow / dot / drag-release moves
const RESUME_DELAY = 3000; // wait after a manual move before auto-rotate resumes
const DRAG_SENSITIVITY = 0.35; // degrees of rotation per dragged pixel
const CARD_GAP = 32; // extra space between cards around the ring

const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);
const mod = (n: number, m: number) => ((n % m) + m) % m;
const shortest = (deg: number) => mod(deg + 180, 360) - 180;

// Each child becomes one card on the ring. The ring spins slowly on its own,
// keeps spinning while the cursor is over it, pauses on keyboard focus / pause button,
// and supports drag + arrows + dots.
function RingCarousel({ label, children }: { label: string; children: ReactNode }) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const step = 360 / count;

  const frameRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Animation state lives in refs so the spin never triggers React re-renders.
  const angle = useRef(0);
  const tween = useRef<{ from: number; to: number; start: number; dur: number } | null>(null);
  const focused = useRef(false);
  const inView = useRef(true);
  const dragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartAngle = useRef(0);
  const resumeAt = useRef(0);
  const activeRef = useRef(0);
  const reduceMotion = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const autoplayRef = useRef(
    typeof window === "undefined" ||
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(() =>
    typeof window === "undefined"
      ? true
      : !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [cardW, setCardW] = useState(340);

  // Distance from the ring's center to each card so neighbors just touch.
  const radius = Math.round((cardW + CARD_GAP) / 2 / Math.tan(Math.PI / Math.max(count, 3)));

  // Apply the current angle to the DOM: rotate the ring, dim cards that face away.
  const paint = useCallback(() => {
    const ring = ringRef.current;
    if (ring) {
      ring.style.transform = `translateZ(${-radius}px) rotateY(${-angle.current}deg)`;
    }
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const rel = shortest(i * step - angle.current);
      const facing = Math.max(0, Math.cos((rel * Math.PI) / 180));
      el.style.opacity = String(0.3 + 0.7 * facing);
    });
    const idx = mod(Math.round(angle.current / step), count);
    if (idx !== activeRef.current) {
      activeRef.current = idx;
      setActive(idx);
    }
  }, [radius, step, count]);

  useLayoutEffect(() => {
    paint();
  }, [paint]);

  // Card width follows the available width.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      const width = frame.clientWidth;
      setCardW(Math.round(Math.min(340, Math.max(240, width * 0.8))));
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  // Skip work while the carousel is off screen.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  // Respect reduced motion: no auto-rotate, and moves jump instead of easing.
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      reduceMotion.current = media.matches;
      if (media.matches) setAutoplay(false);
    };
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    autoplayRef.current = autoplay;
  }, [autoplay]);

  // The animation loop.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;

      const t = tween.current;
      if (t) {
        const p = Math.min((now - t.start) / t.dur, 1);
        angle.current = t.from + (t.to - t.from) * easeOut(p);
        if (p >= 1) tween.current = null;
        paint();
      } else if (
        autoplayRef.current &&
        inView.current &&
        !dragging.current &&
        !focused.current &&
        now > resumeAt.current
      ) {
        angle.current += AUTO_SPEED * dt;
        paint();
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [paint]);

  const animateTo = useCallback((target: number) => {
    resumeAt.current = performance.now() + RESUME_DELAY;
    if (reduceMotion.current) {
      tween.current = null;
      angle.current = target;
      paint();
      return;
    }
    tween.current = { from: angle.current, to: target, start: performance.now(), dur: SNAP_MS };
  }, [paint]);

  // Rapid clicks queue up because each move starts from where the last one ends.
  const base = () => (tween.current ? tween.current.to : angle.current);

  const move = (direction: 1 | -1) => {
    const from = Math.round(base() / step) * step;
    animateTo(from + direction * step);
  };

  const goTo = (index: number) => {
    const from = base();
    animateTo(from + shortest(index * step - from));
  };

  // Drag / swipe
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    tween.current = null;
    dragStartX.current = e.clientX;
    dragStartAngle.current = angle.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    angle.current = dragStartAngle.current - (e.clientX - dragStartX.current) * DRAG_SENSITIVITY;
    paint();
  };
  const onPointerEnd = () => {
    if (!dragging.current) return;
    dragging.current = false;
    animateTo(Math.round(angle.current / step) * step);
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  };

  return (
    <div
      onFocus={(e: ReactFocusEvent<HTMLDivElement>) => {
        focused.current = e.target.matches(":focus-visible");
      }}
      onBlur={() => {
        focused.current = false;
      }}
    >
      <div
        ref={frameRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        className="relative cursor-grab touch-pan-y select-none py-6 [perspective:1600px] active:cursor-grabbing
                   focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f9cf0]"
      >
        {/* The ring: every card sits in the same grid cell, then gets rotated out to its spot. */}
        <div ref={ringRef} className="grid will-change-transform [transform-style:preserve-3d]">
          {slides.map((slide, index) => (
            <div
              key={index}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              aria-hidden={index !== active}
              style={{
                width: cardW,
                transform: `rotateY(${index * step}deg) translateZ(${radius}px)`,
              }}
              className="flex flex-col justify-self-center [backface-visibility:hidden] [grid-area:1/1]"
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      {count > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            className={arrowClass}
            aria-label="Previous category"
            onClick={() => move(-1)}
          >
            <FaChevronLeft aria-hidden="true" />
          </button>

          <button
            type="button"
            className={arrowClass}
            aria-label={autoplay ? "Pause rotation" : "Start rotation"}
            aria-pressed={!autoplay}
            onClick={() => setAutoplay((value) => !value)}
          >
            {autoplay ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
          </button>

          <div className="flex items-center gap-2" role="group" aria-label={`${label} pages`}>
            {Array.from({ length: count }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to category ${index + 1}`}
                aria-current={active === index}
                onClick={() => goTo(index)}
                className={`h-2 cursor-pointer rounded-full border-0 p-0 transition-all duration-300 ease-in
                  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f9cf0] ${
                    active === index
                      ? "w-6 bg-[#f4f6ff]"
                      : "w-2 bg-[rgba(244,246,255,0.35)] hover:bg-[rgba(244,246,255,0.6)]"
                  }`}
              />
            ))}
          </div>

          <button
            type="button"
            className={arrowClass}
            aria-label="Next category"
            onClick={() => move(1)}
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

const stackGroups: StackGroup[] = [
  {
    title: "Programming Languages:",
    items: [
      {
        name: "Java",
        description: "Application development",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
      },
      {
        name: "C++",
        description: "Systems programming",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
      },
      {
        name: "JavaScript",
        description: "Interactive behavior",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      },
      {
        name: "TypeScript",
        description: "Typed JavaScript development",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
      },
    ],
  },
  {
    title: "WebDev Front end:",
    items: [
      {
        name: "HTML",
        description: "Web structure",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
      },
      {
        name: "CSS",
        description: "Visual design",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
      },
      {
        name: "JavaScript",
        description: "Interactive behavior",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      },
      {
        name: "Tailwind CSS",
        description: "Utility-first styling",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "TypeScript",
        description: "Typed JavaScript development",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
      },
      {
        name: "React",
        description: "Reusable interfaces with components and state",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
    ],
  },
  {
    title: "WebDev Back end:",
    items: [
      {
        name: "Node.js",
        description: "Application development",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express.js",
        description: "Server-side routing and APIs",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
      },
      {
        name: "PostgreSQL",
        description: "Relational database",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "JWT Authentication",
        description: "Secure login and protected routes",
        icon: "https://cdn.simpleicons.org/jsonwebtokens",
      },
      {
        name: "REST APIs",
        description: "Resource-based web services",
        badge: "API",
      },
    ],
  },
  {
    title: "Desktop Development:",
    items: [
      {
        name: "React + Electron",
        description: "Cross-platform desktop apps",
        icon: "https://cdn.simpleicons.org/electron",
      },
      {
        name: "Node.js",
        description: "Application development",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express.js",
        description: "Server-side routing and APIs",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
      },
      {
        name: "SQLite",
        description: "Lightweight local database",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg",
      },
      {
        name: "PostgreSQL",
        description: "Relational database",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      },
    ],
  },
  {
    title: "Mobile Development:",
    items: [
      {
        name: "React Native + Expo",
        description: "Cross-platform mobile apps",
        icon: "https://cdn.simpleicons.org/expo",
      },
      {
        name: "Node.js",
        description: "Application development",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express.js",
        description: "Server-side routing and APIs",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
      },
      {
        name: "SQLite",
        description: "On-device local database",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg",
      },
      {
        name: "PostgreSQL",
        description: "Relational database",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      },
    ],
  },
  {
    title: "Other Tools:",
    items: [
      {
        name: "Docker",
        description: "Containerized app environments",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
      },
      {
        name: "Git",
        description: "Version control",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        description: "Code hosting and collaboration",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      },
      {
        name: "Vitest",
        description: "Unit testing",
        icon: "https://cdn.simpleicons.org/vitest",
      },
      {
        name: "Vercel",
        description: "Frontend hosting and deployment",
        icon: "https://cdn.simpleicons.org/vercel",
      },
      {
        name: "Railway",
        description: "Backend and database hosting",
        icon: "https://cdn.simpleicons.org/railway",
      },
      {
        name: "Render",
        description: "Web service and backend hosting",
        icon: "https://cdn.simpleicons.org/render",
      },
      {
        name: "Neon",
        description: "Serverless PostgreSQL database",
        icon: "https://cdn.simpleicons.org/neon",
      },
      {
        name: "VS Code",
        description: "Code editor and debugging",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
      },
      {
        name: "Canva",
        description: "Graphic and visual design",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg",
      },
      {
        name: "Google Cloud",
        description: "Cloud computing and services",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg",
      },
      {
        name: "AWS",
        description: "Cloud infrastructure and hosting",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg",
      },
    ],
  },
];

type AiAgent = {
  name: string;
  icon: ReactNode | string;
};

const aiAgents: AiAgent[] = [
  {
    name: "Claude",
    icon: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/claude.svg",
  },
  {
    name: "ChatGPT",
    icon: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/openai.svg",
  },
  {
    name: "GitHub Copilot",
    icon: <SiGithubcopilot className="h-5 w-5 text-[#0d1729]" aria-hidden="true" />,
  },
  {
    name: "Microsoft Copilot",
    icon: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/copilot.svg",
  },
  {
    name: "Gemini AI",
    icon: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/gemini.svg",
  },
];

const panelClass = "angle-card";

export default function Stack() {
  return (
    <div
      className="relative min-h-screen box-border overflow-clip text-[#f4f6ff]
                 bg-[image:linear-gradient(135deg,#050a2e_0%,#0a1245_55%,#11209a_100%)]"
    >
      <style>{cardStyles}</style>
      <main className="relative z-[1] mx-auto box-border w-full max-w-[1100px] px-6 pt-[108px] pb-20 sm:px-10">
        <section className="motion-reveal">
          <SectionTitle>Tech Stack/ToolKit:</SectionTitle>

          <RingCarousel label="Stack categories">
            {stackGroups.map((group, index) => (
              <div key={group.title} className="flex h-full flex-col">
                {/* Header on top of each box */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-l-[3px] border-[#3b4fd8] bg-[#050a2e] px-5 py-5">
                  <span
                    className="block text-[2.8rem] font-extrabold leading-none text-transparent"
                    style={{ WebkitTextStroke: "1.5px #8f9cf0" }}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="m-0 min-w-0 flex-1 text-[1.05rem] font-extrabold uppercase leading-[1.25] tracking-[0.04em] text-[#f4f6ff]">
                    {group.title}
                  </h3>
                  <p className="m-0 w-full text-[0.75rem] font-medium uppercase tracking-[0.35em] text-[#8f9cf0]">
                    {String(group.items.length).padStart(2, "0")} Items
                  </p>
                </div>

                {/* Gradient panel with cards */}
                <div
                  className="flex-1 border-t border-[rgba(143,156,240,0.3)] p-5"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(143,156,240,0.3) 0%, rgba(35,52,170,0.32) 40%, rgba(17,32,154,0.55) 100%)",
                  }}
                >
                  <div className="motion-stagger flex flex-wrap content-start gap-3">
                    {group.items.map((item) => (
                      <div
                        key={`${group.title}-${item.name}`}
                        title={item.description}
                        className="motion-reveal motion-card angle-card angle-card-sm angle-card-hover flex max-w-full items-center gap-2.5 whitespace-nowrap px-5 py-3.5"
                      >
                        {item.icon ? (
                          <img
                            className="h-6 w-6 shrink-0 rounded-md bg-white object-contain p-[3px]"
                            src={item.icon}
                            alt=""
                          />
                        ) : (
                          <span
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md
                                       bg-[rgba(244,246,255,0.08)] text-[0.55rem] font-extrabold text-[#f4f6ff]"
                          >
                            {item.badge}
                          </span>
                        )}
                        <h3 className="m-0 text-[0.9rem] font-bold text-[#f4f6ff]">{item.name}</h3>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* AI assistants box, the last card on the ring */}
            <section className={`${panelClass} motion-reveal motion-card h-full p-6`}>
              <div className="mb-5 flex items-center gap-4">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-sm font-extrabold text-[#11209a]"
                  aria-hidden="true"
                >
                  AI
                </span>
                <h2 className="m-0 text-[1.35rem] font-extrabold text-[#f4f6ff]">My AI assistants</h2>
              </div>
              <ul className="motion-stagger m-0 flex list-none flex-wrap gap-3 p-0">
                {aiAgents.map((agent) => (
                  <li
                    key={agent.name}
                    className="motion-reveal motion-card angle-card angle-card-sm flex items-center gap-2.5 px-5 py-3.5 text-[0.9rem] font-medium text-[#c9d0f5]"
                  >
                    {typeof agent.icon === "string" ? (
                      <img
                        className="h-7 w-7 shrink-0 rounded bg-white p-1 object-contain"
                        src={agent.icon}
                        alt=""
                      />
                    ) : (
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-white p-1 text-[#0d1729]">
                        {agent.icon}
                      </span>
                    )}
                    {agent.name}
                  </li>
                ))}
                
              </ul>
            </section>
          </RingCarousel>
        </section>
      </main>
    </div>
  );
}