import { FaFacebook, FaTiktok, FaGithub } from "react-icons/fa";
import { SiVercel, SiWhatsapp } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 text-center py-6 mt-10">
      <div className="flex justify-center space-x-6 mb-4">
        <a
          href="https://www.facebook.com/share/15eavAcNST/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition"
        >
          <FaFacebook size={24} />
        </a>
        <a
          href="https://www.tiktok.com/@hashimali.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition"
        >
          <FaTiktok size={24} />
        </a>
        <a
          href="https://wa.me/923226542475"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition"
        >
          <SiWhatsapp size={24} />
        </a>
        <a
          href="https://github.com/hashim11-dell"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition"
        >
          <FaGithub size={24} />
        </a>
        <a
          href="https://vercel.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition"
        >
          <SiVercel size={24} />
        </a>
      </div>
      <p className="text-sm">
        © {new Date().getFullYear()} My Portfolio. All rights reserved.
      </p>
    </footer>
  );
}
