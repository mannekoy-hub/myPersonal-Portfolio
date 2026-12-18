import {
    useEffect,
    useRef,
    useState,
    type KeyboardEvent as ReactKeyboardEvent,
    type PointerEvent as ReactPointerEvent,
} from 'react';
import { FaChevronLeft, FaChevronRight, FaPause, FaPlay } from 'react-icons/fa';
import ecommerce from "../assets/ecommerce.png";
import SBO from "../assets/SBO.png"
import Ctasks from '../assets/CTasks.jpg'
import Cbudget from '../assets/CBudget.jpg'
type ProjectItem = {
    Pictures: string[];
    title: string;
    description: string;
    tech: string[];
};

const projects: ProjectItem[] = [
    {
        Pictures: [ecommerce],
        title: "e-commerce EZShopping",
        description:
            "I built e-commerce EZShopping to strengthen my full stack skills and learn how online businesses work. It's a React, TypeScript and Tailwind storefront with a Node/Express API and a Postgres database, covering products, categories, cart, and the customer journey. It prepares me to build business websites for real clients.",
        tech: ["React", "TailwindCSS", "TypeScript", "Node.js + Express", "PostgreSQL"],
    },
    {
        Pictures: [SBO],
        title: "Student Budget Optimizer Mobile and desktop",
        description:
            "Student Budget Optimizer is a desktop and mobile app that helps students avoid overspending by prioritizing essential expenses and making smarter budget decisions.",
        tech: ["React+expo for mobile", "SQLITE",  "React + electron for desktop"]
    },
    {
        Pictures: [Cbudget, Ctasks],
        title: "Centric: Task & Budget",
        description:
            "Centric is a mobile app that keeps your tasks and budget in one place. Organize to-dos with due dates and times, track your spending, and separate everything into workspaces. Problem it solves: People juggle one app for tasks and another for money, so deadlines get missed and spending goes untracked. Centric puts both in a single, simple app.",
        tech: ["React+expo for mobile", "SQLITE"]
    }

];


const cardStyles = `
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
    #0a1245 0%, #0a1245 14%,
    #3b4fd8 14%, #3b4fd8 86%,
    #0a1245 86%, #0a1245 100%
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

const arrowClass =
    'absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full ' +
    'border-2 border-[#3b4fd8] bg-[#0a1245] text-sm text-[#f4f6ff] cursor-pointer ' +
    'shadow-[0_6px_18px_rgba(2,5,30,0.5)] transition duration-200 ease-in ' +
    'hover:bg-[#11209a] hover:border-[#8f9cf0] ' +
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f9cf0] ' +
    'md:h-11 md:w-11 md:text-base';

const pauseButtonClass =
    'flex h-9 w-9 items-center justify-center rounded-full ' +
    'border-2 border-[#3b4fd8] bg-[#0a1245] text-xs text-[#f4f6ff] cursor-pointer ' +
    'transition duration-200 ease-in ' +
    'hover:bg-[#11209a] hover:border-[#8f9cf0] ' +
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f9cf0]';

const AUTO_SPEED = 30; // pixels per second
const RESUME_MS = 1200; // how long after you stop scrolling by hand before the loop continues
const MOVE_MS = 700; // duration of an arrow-button move
const GAP = 24; // matches gap-6

const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);
const mod = (n: number, m: number) => ((n % m) + m) % m;

export function Project() {
    const scrollerRef = useRef<HTMLDivElement>(null);
    const groupRef = useRef<HTMLDivElement>(null);

    // Scroll state lives in refs so the animation never triggers React re-renders.
    const pos = useRef(0); // our own (fractional) scroll position
    const lastWritten = useRef(0); // the scrollLeft value we last set ourselves
    const loopWidth = useRef(0); // width of one full set of cards
    const ready = useRef(false);
    const tween = useRef<{ from: number; to: number; start: number; dur: number } | null>(null);
    const dragging = useRef(false);
    const lastX = useRef(0);
    const userUntil = useRef(0);
    const inView = useRef(true);
    const reduceMotion = useRef(
        typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    const autoplayRef = useRef(
        typeof window === 'undefined' ||
            !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    const [autoplay, setAutoplay] = useState(() =>
        typeof window === 'undefined'
            ? true
            : !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    const [copies, setCopies] = useState(4);

    useEffect(() => {
        autoplayRef.current = autoplay;
    }, [autoplay]);

    // Respect reduced motion: no auto-scroll, and arrow moves jump instead of easing.
    useEffect(() => {
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        const updatePreference = () => {
            reduceMotion.current = media.matches;
            if (media.matches) setAutoplay(false);
        };
        media.addEventListener('change', updatePreference);
        return () => media.removeEventListener('change', updatePreference);
    }, []);

    // Measure one set of cards, render enough copies to fill any screen width,
    // and start in the middle so you can scroll either way.
    useEffect(() => {
        const scroller = scrollerRef.current;
        const group = groupRef.current;
        if (!scroller || !group) return;

        const measure = () => {
            const width = group.getBoundingClientRect().width;
            if (width <= 0) return;
            loopWidth.current = width;
            setCopies(Math.max(4, Math.ceil(scroller.clientWidth / width) + 3));

            if (!ready.current) {
                scroller.scrollLeft = width;
                pos.current = width;
                lastWritten.current = scroller.scrollLeft;
                ready.current = true;
            }
        };

        measure();
        if (typeof ResizeObserver === 'undefined') return;

        const observer = new ResizeObserver(measure);
        observer.observe(scroller);
        observer.observe(group);
        return () => observer.disconnect();
    }, []);

    // Skip the animation work while the carousel is off screen.
    useEffect(() => {
        const scroller = scrollerRef.current;
        if (!scroller || typeof IntersectionObserver === 'undefined') return;

        const observer = new IntersectionObserver(([entry]) => {
            inView.current = entry.isIntersecting;
        });
        observer.observe(scroller);
        return () => observer.disconnect();
    }, []);

    // The animation loop.
    useEffect(() => {
        let raf = 0;
        let last = performance.now();

        const loop = (now: number) => {
            raf = requestAnimationFrame(loop);

            const dt = Math.min(now - last, 50) / 1000;
            last = now;

            const scroller = scrollerRef.current;
            const width = loopWidth.current;
            if (!scroller || !width || !ready.current) return;

            // 1) Did the visitor scroll by hand (wheel, trackpad, touch, drag)? Follow them.
            const actual = scroller.scrollLeft;
            if (Math.abs(actual - lastWritten.current) > 1.5) {
                pos.current = actual;
                lastWritten.current = actual;
                userUntil.current = now + RESUME_MS;
                tween.current = null;
            }

            const busy = dragging.current || now < userUntil.current;
            let write = false;

            // 2) Move: an arrow animation wins, otherwise the slow automatic drift.
            const t = tween.current;
            if (t) {
                const p = Math.min((now - t.start) / t.dur, 1);
                pos.current = t.from + (t.to - t.from) * easeOut(p);
                if (p >= 1) tween.current = null;
                write = true;
            } else if (!busy && autoplayRef.current && inView.current) {
                pos.current += AUTO_SPEED * dt;
                write = true;
            }

            // 3) Wrap around. Every set of cards is identical, so jumping by one set is invisible.
            const max = scroller.scrollWidth - scroller.clientWidth;
            let next = pos.current;
            if (!busy || tween.current) {
                if (next < width || next >= 2 * width) next = width + mod(next - width, width);
            } else if (next < 2) {
                next += width;
            } else if (next > max - 2) {
                next -= width;
            }
            if (next !== pos.current) {
                const delta = next - pos.current;
                pos.current = next;
                if (tween.current) {
                    tween.current.from += delta;
                    tween.current.to += delta;
                }
                write = true;
            }

            if (write) {
                scroller.scrollLeft = pos.current;
                lastWritten.current = scroller.scrollLeft;
            }
        };

        raf = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(raf);
    }, []);

    const stepSize = () => {
        const card = groupRef.current?.firstElementChild as HTMLElement | null;
        return (card ? card.getBoundingClientRect().width : 440) + GAP;
    };

    // Arrow buttons: move by one card. Quick repeated clicks stack up.
    const move = (direction: 1 | -1) => {
        const scroller = scrollerRef.current;
        if (!scroller || !ready.current) return;

        const from = tween.current ? tween.current.to : pos.current;
        const target = from + direction * stepSize();

        if (reduceMotion.current) {
            tween.current = null;
            pos.current = target;
            scroller.scrollLeft = target;
            lastWritten.current = scroller.scrollLeft;
            return;
        }

        tween.current = {
            from: pos.current,
            to: target,
            start: performance.now(),
            dur: MOVE_MS,
        };
    };

    // Mouse drag to scroll. Touch and trackpad use the browser's own scrolling.
    const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        dragging.current = true;
        tween.current = null;
        lastX.current = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (!dragging.current) return;
        e.currentTarget.scrollLeft -= e.clientX - lastX.current;
        lastX.current = e.clientX;
    };
    const onPointerEnd = () => {
        if (!dragging.current) return;
        dragging.current = false;
        userUntil.current = performance.now() + RESUME_MS;
    };

    const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'ArrowLeft') move(-1);
        if (e.key === 'ArrowRight') move(1);
    };

    const stopMove = () => {
        tween.current = null;
    };

    return (
        <div
            className="relative min-h-screen box-border overflow-clip text-[#f4f6ff]
                 bg-[image:radial-gradient(ellipse_at_85%_10%,rgba(59,79,216,0.45),transparent_55%),linear-gradient(135deg,#050a2e_0%,#0a1245_55%,#11209a_100%)]
                 before:content-[''] before:absolute before:z-0 before:rounded-full before:pointer-events-none
                 before:w-[560px] before:h-[560px] before:-right-[180px] before:-bottom-[220px]
                 before:border before:border-[rgb(143, 156, 240)]
                 after:content-[''] after:absolute after:z-0 after:rounded-full after:pointer-events-none
                 after:w-[380px] after:h-[380px] after:-right-[90px] after:-bottom-[130px]
                 after:border after:border-[rgba(143, 156, 240, 0.93)]"
        >
            <style>{cardStyles}</style>

            <main className="relative z-[1] mx-auto box-border w-full max-w-[1100px] px-6 pt-[108px] pb-20 sm:px-10">
                <div className="motion-reveal mb-10 border-l-[3px] border-[#3b4fd8] pl-6">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <h1 className="m-0 text-[clamp(1.9rem,4vw,3.1rem)] font-extrabold leading-[1.12] tracking-[0.02em] text-[#f4f6ff]">
                            Projects
                        </h1>
                        {/* Counts the projects array, so it goes up by itself when you add a project. */}
                        <p
                            className="m-0 rounded-full border border-[rgba(143,156,240,0.28)] bg-[rgba(17,32,154,0.35)]
                                   px-4 py-2 text-[1.50rem] font-semibold text-[#c9d0f5]"
                        >
                            Total projects: {projects.length}
                        </p>
                    </div>
                    <span
                        className="mt-4 block h-[3px] w-[90px] rounded-[2px] bg-[image:linear-gradient(90deg,#f4f6ff,#3b4fd8)]"
                        aria-hidden="true"
                    ></span>
                </div>

                {/* Full-width strip: breaks out of the page margins so cards run edge to edge. */}
                <div className="relative left-1/2 w-screen -translate-x-1/2">
                    <button
                        type="button"
                        className={`${arrowClass} left-3 md:left-6`}
                        aria-label="Previous project"
                        onClick={() => move(-1)}
                    >
                        <FaChevronLeft aria-hidden="true" />
                    </button>

                    <div
                        ref={scrollerRef}
                        role="region"
                        aria-roledescription="carousel"
                        aria-label="Projects"
                        tabIndex={0}
                        onKeyDown={onKeyDown}
                        onPointerDown={onPointerDown}
                        onPointerMove={onPointerMove}
                        onPointerUp={onPointerEnd}
                        onPointerCancel={onPointerEnd}
                        onWheel={stopMove}
                        onTouchStart={stopMove}
                        className="flex cursor-grab select-none overflow-x-auto overflow-y-hidden overscroll-x-contain py-3 active:cursor-grabbing
                               [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                               focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#8f9cf0]"
                    >
                        {/* The same set of cards repeated, so the loop never runs out. Copies are hidden from screen readers. */}
                        {Array.from({ length: copies }, (_, copy) => (
                            <div
                                key={copy}
                                ref={copy === 0 ? groupRef : undefined}
                                aria-hidden={copy > 0 ? true : undefined}
                                className="flex shrink-0 gap-6 pr-6"
                            >
                                {projects.map((project) => (
                                    <article
                                        key={`${copy}-${project.title}`}
                                        className="motion-card angle-card angle-card-hover group relative flex w-[min(85vw,440px)] shrink-0 flex-col overflow-hidden p-7"
                                    >
                                        <div
                                            className={`mb-5 aspect-video w-full overflow-hidden rounded-lg ${
                                                project.Pictures.length > 1 ? 'grid grid-cols-2 gap-2' : ''
                                            }`}
                                        >
                                            {project.Pictures.map((picture, index) => (
                                                <img
                                                    key={index}
                                                    src={picture}
                                                    alt=""
                                                    draggable={false}
                                                    className={`h-full w-full object-cover ${
                                                        project.Pictures.length > 1 ? 'rounded-md object-top' : ''
                                                    }`}
                                                />
                                            ))}
                                        </div>

                                        <h2 className="relative m-0 mb-3 pr-10 text-[1.2rem] font-bold leading-[1.3] text-[#f4f6ff]">
                                            {project.title}
                                        </h2>
                                        <span
                                            className="mb-4 block h-[2px] w-10 rounded-[2px] bg-[#3b4fd8]"
                                            aria-hidden="true"
                                        ></span>
                                        <p className="m-0 flex-1 text-[0.98rem] leading-[1.7] text-[#c9d0f5]">
                                            {project.description}
                                        </p>

                                        <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0">
                                            {project.tech.map((tech) => (
                                                <li
                                                    key={tech}
                                                    className="rounded-full border border-[rgba(143,156,240,0.28)] bg-[rgba(17,32,154,0.35)]
                                                           px-3 py-1 text-[0.8rem] font-semibold text-[#c9d0f5]"
                                                >
                                                    {tech}
                                                </li>
                                            ))}
                                        </ul>
                                    </article>
                                ))}
                            </div>
                        ))}
                    </div>

                    <button
                        type="button"
                        className={`${arrowClass} right-4 md:right-6`}
                        aria-label="Next project"
                        onClick={() => move(1)}
                    >
                        <FaChevronRight aria-hidden="true" />
                    </button>
                </div>

                <div className="mt-6 flex items-center justify-center">
                    <button
                        type="button"
                        className={pauseButtonClass}
                        aria-label={autoplay ? 'Pause automatic scrolling' : 'Start automatic scrolling'}
                        aria-pressed={!autoplay}
                        onClick={() => setAutoplay((value) => !value)}
                    >
                        {autoplay ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
                    </button>
                </div>
            </main>
        </div>
    );
}