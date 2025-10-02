import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="container mx-auto px-6 py-20">
      <section className="flex flex-col md:flex-row items-center gap-12">
        {/* Left Image */}
        <div className="flex-1 flex justify-center">
          <Image
            src="/pic.jpg"
            alt="About Me"
            width={400}
            height={400}
            className="rounded-2xl shadow-xl"
          />
        </div>

        {/* Right Content */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-6">About Me</h1>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            I’m <span className="font-semibold text-blue-600">Hashimali</span>, a passionate Full-Stack Developer
            with expertise in modern web technologies. I enjoy crafting clean,
            responsive, and user-friendly digital experiences that leave an impact.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Over the past few years, I have worked on a variety of projects ranging from
            personal portfolios, business websites, to scalable SaaS applications.
            I focus on delivering high-quality code and visually appealing designs.
          </p>

          {/* Skills */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-white rounded-lg shadow text-center">
              <h3 className="font-semibold text-lg">Frontend</h3>
              <p className="text-gray-600 text-sm">Next.js, React, Tailwind</p>
            </div>
            <div className="p-4 bg-white rounded-lg shadow text-center">
              <h3 className="font-semibold text-lg">Backend</h3>
              <p className="text-gray-600 text-sm">Node.js, Express, Databases</p>
            </div>
            <div className="p-4 bg-white rounded-lg shadow text-center">
              <h3 className="font-semibold text-lg">UI/UX</h3>
              <p className="text-gray-600 text-sm">Figma, Modern Design Systems</p>
            </div>
            <div className="p-4 bg-white rounded-lg shadow text-center">
              <h3 className="font-semibold text-lg">Deployment</h3>
              <p className="text-gray-600 text-sm">Vercel, Docker, Cloud</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
