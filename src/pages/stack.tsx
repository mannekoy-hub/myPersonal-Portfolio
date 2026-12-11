import type { ReactNode } from "react";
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
          <SectionTitle>Current Stack/ToolKit:</SectionTitle>

          <div className="flex flex-col gap-14">
            {stackGroups.map((group, index) => (
              <div key={group.title} className="flex flex-col">
                {/* Header on top of each box */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-l-[3px] border-[#3b4fd8] bg-[#050a2e] px-6 py-5">
                  <span
                    className="block text-[2.8rem] font-extrabold leading-none text-transparent"
                    style={{ WebkitTextStroke: "1.5px #8f9cf0" }}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="hidden h-10 w-[6px] bg-[#f4f6ff] sm:block"
                    aria-hidden="true"
                  ></span>
                  <h3 className="m-0 text-[1.15rem] font-extrabold uppercase leading-[1.25] tracking-[0.04em] text-[#f4f6ff] sm:text-[1.35rem]">
                    {group.title}
                  </h3>
                  <p className="m-0 text-[0.75rem] font-medium uppercase tracking-[0.35em] text-[#8f9cf0] sm:ml-auto">
                    {String(group.items.length).padStart(2, "0")} Items
                  </p>
                </div>

                {/* Gradient panel with cards */}
                <div
                  className="border-t border-[rgba(143,156,240,0.3)] p-5 sm:p-6"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(143,156,240,0.3) 0%, rgba(35,52,170,0.32) 40%, rgba(17,32,154,0.55) 100%)",
                  }}
                >
                  <div className="motion-stagger grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {group.items.map((item) => (
                      <div
                        key={`${group.title}-${item.name}`}
                        className="motion-reveal motion-card angle-card angle-card-sm angle-card-hover flex items-center gap-4 p-5"
                      >
                        {item.icon ? (
                          <img
                            className="h-11 w-11 shrink-0 rounded-lg bg-white object-contain p-2"
                            src={item.icon}
                            alt=""
                          />
                        ) : (
                          <span
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg
                                       bg-[rgba(244,246,255,0.08)] text-[0.85rem] font-extrabold text-[#f4f6ff]"
                          >
                            {item.badge}
                          </span>
                        )}
                        <div className="min-w-0">
                          <h3 className="m-0 text-[1rem] font-bold text-[#f4f6ff]">{item.name}</h3>
                          <p className="m-0 mt-0.5 text-[0.88rem] leading-[1.5] text-[#c9d0f5]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

        <section className={`${panelClass} motion-reveal motion-card mx-6 mt-16 p-6 sm:mx-10 sm:p-8 lg:mx-auto lg:w-[calc(100%-5rem)] lg:max-w-[1100px]`}>
          <div className="mb-5 flex items-center gap-4">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-sm font-extrabold text-[#11209a]"
              aria-hidden="true"
            >
              AI
            </span>
            <h2 className="m-0 text-[1.35rem] font-extrabold text-[#f4f6ff]">My AI assistants</h2>
          </div>
          <ul className="motion-stagger m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {aiAgents.map((agent) => (
              <li
                key={agent.name}
                className="motion-reveal motion-card angle-card angle-card-sm flex items-center gap-3 px-5 py-7 text-[0.98rem] font-medium text-[#c9d0f5]"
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
    </div>
  );
}