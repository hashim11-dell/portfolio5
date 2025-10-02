import Image from "next/image";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function ProjectsPage() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "A modern personal portfolio built with Next.js, TailwindCSS, and TypeScript.",
      img: "/pic.jpg",
      github: "https://github.com/hashim11-dell/portfolio-website",
      demo: "https://your-portfolio.vercel.app",
    },
    {
      title: "E-Commerce Store",
      desc: "Full-stack e-commerce platform with shopping cart, Stripe payments, and admin dashboard.",
      img: "/tennis.jpeg",
      github: "https://github.com/hashim11-dell/ecommerce-store",
      demo: "https://your-ecommerce.vercel.app",
    },
    {
      title: "Blog Platform",
      desc: "Dynamic blog platform with markdown support, authentication, and SEO optimization.",
      img: "/blog.png",
      github: "https://github.com/hashim11-dell/blog-platform",
      demo: "https://your-blog.vercel.app",
    },
  ];

  return (
    <main className="container mx-auto px-6 py-20">
      <section className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">My Projects</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Here are some of my recent works. Each project is built with passion,
          clean code, and modern design practices.
        </p>
      </section>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition group"
          >
            {/* Image */}
            <div className="relative w-full h-56 overflow-hidden rounded-t-xl">
              <Image
                src={project.img}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.desc}</p>

              <div className="flex space-x-4">
                <a
                  href={project.demo}
                  target="_blank"
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  <FaExternalLinkAlt />
                  <span>Live Demo</span>
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  className="flex items-center space-x-2 px-4 py-2 border border-gray-400 rounded-lg hover:bg-gray-100 transition"
                >
                  <FaGithub />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
