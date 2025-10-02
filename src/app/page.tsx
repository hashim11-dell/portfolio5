import Image from "next/image";

export default function HomePage() {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between container mx-auto px-6 py-20 gap-10">
      {/* Left Content */}
      <div className="flex-1 text-center md:text-left">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Hi, I’m <span className="text-blue-600">Hashimali</span> 👋
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-6">
          I’m a <span className="font-semibold">Full-Stack Web Developer</span> passionate about building 
          modern, responsive, and scalable web applications using 
          <span className="text-blue-600"> Next.js, React,</span> and <span className="text-blue-600">TailwindCSS</span>.  
          I focus on creating seamless user experiences and clean UI design.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <a
            href="/projects"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            View My Work
          </a>
          <a
            href="/contact"
            className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg shadow hover:bg-blue-50 transition"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Right Image */}
      <div className="flex-1 flex justify-center md:justify-end">
        <Image
          src="/pic.jpg"
          alt="Profile Picture"
          width={350}
          height={350}
          className="rounded-full shadow-lg border-4 border-blue-600"
        />
      </div>
    </section>
  );
}
