export default function Hero() {
  return (
    <section
      id="about"
      className="min-h-[90vh] flex flex-col items-center justify-center text-center px-6 py-24 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-indigo-950"
    >
      <div className="max-w-3xl mx-auto">
        <div className="mb-6 inline-flex items-center justify-center w-24 h-24 rounded-full bg-indigo-600 text-white text-4xl font-bold shadow-lg">
          PH
        </div>
        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-4">
          Hi, I&apos;m{" "}
          <span className="text-indigo-600 dark:text-indigo-400">
            Pavan Hadimani
          </span>
        </h1>
        <p className="text-xl sm:text-2xl font-medium text-gray-600 dark:text-gray-300 mb-6">
          Full-Stack Developer · React · Next.js · Node.js
        </p>
        <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
          I build fast, accessible, and delightful web experiences. Passionate
          about clean code, developer tooling, and turning complex problems into
          elegant solutions.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#projects"
            className="px-6 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors shadow"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-700 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
