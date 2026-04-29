interface ContactLink {
  label: string;
  href: string;
  icon: string;
}

const links: ContactLink[] = [
  {
    label: "Email",
    href: "mailto:pavan.hadimani@example.com",
    icon: "✉️",
  },
  {
    label: "GitHub",
    href: "https://github.com/pavanhadimani",
    icon: "🐙",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/pavanhadimani",
    icon: "💼",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-white dark:bg-gray-950"
    >
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Get in Touch</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-12 text-lg">
          I&apos;m open to new opportunities, collaborations, or just a friendly
          chat. Reach out through any of the channels below.
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          {links.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-md transition-all font-semibold text-sm"
            >
              <span className="text-xl">{icon}</span>
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
