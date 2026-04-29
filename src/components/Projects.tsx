interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
}

const projects: Project[] = [
  {
    title: "DevBoard",
    description:
      "A real-time developer dashboard that aggregates GitHub activity, CI/CD status, and deployment logs into a single pane of glass. Built with Next.js, WebSockets, and PostgreSQL.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "WebSockets", "Tailwind CSS"],
    github: "https://github.com/pavanhadimani",
    demo: "#",
  },
  {
    title: "ShopSwift",
    description:
      "A high-performance e-commerce storefront with server-side rendering, Stripe payments, and an admin panel. Achieves 98+ Lighthouse score and sub-second page loads.",
    tech: ["Next.js", "Stripe", "Prisma", "MySQL", "Vercel"],
    github: "https://github.com/pavanhadimani",
    demo: "#",
  },
  {
    title: "NoteFlow",
    description:
      "A collaborative markdown note-taking app with real-time sync, version history, and AI-powered summarization. Supports offline editing via service workers.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB", "OpenAI API"],
    github: "https://github.com/pavanhadimani",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-white dark:bg-gray-950"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Projects
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-14 max-w-xl mx-auto">
          A selection of things I&apos;ve built — from side projects to
          production applications.
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="flex flex-col rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm flex-1 mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 text-sm font-semibold">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  GitHub ↗
                </a>
                {project.demo !== "#" && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
