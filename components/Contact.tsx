// components/Contact.tsx
import { FaFacebook, FaWhatsapp, FaGithub, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-slate-950">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-6">Get In Touch</h2>
        <p className="text-slate-300 text-lg mb-12">
          Interested in working together or have an exciting project? Feel free to reach out!
        </p>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {/* Email */}
          <a
            href="mailto:bounmayangp@gmail.com"
            className="flex flex-col items-center gap-3 p-6 bg-slate-900 hover:bg-slate-800 rounded-lg transition group"
          >
            <FaEnvelope className="text-4xl text-red-400 group-hover:text-red-500 transition" />
            <span className="text-white font-semibold">Email</span>
            <span className="text-slate-400 text-sm group-hover:text-red-400 transition">
              bounmayangp@gmail.com
            </span>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Bounmayang"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-6 bg-slate-900 hover:bg-slate-800 rounded-lg transition group"
          >
            <FaGithub className="text-4xl text-gray-300 group-hover:text-white transition" />
            <span className="text-white font-semibold">GitHub</span>
            <span className="text-slate-400 text-sm group-hover:text-gray-200 transition">
              @Bounmayang
            </span>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/8562029599329"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-6 bg-slate-900 hover:bg-slate-800 rounded-lg transition group"
          >
            <FaWhatsapp className="text-4xl text-green-500 group-hover:text-green-400 transition" />
            <span className="text-white font-semibold">WhatsApp</span>
            <span className="text-slate-400 text-sm group-hover:text-green-400 transition">
              +856 020 29599329
            </span>
          </a>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/YpVin"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-6 bg-slate-900 hover:bg-slate-800 rounded-lg transition group"
          >
            <FaFacebook className="text-4xl text-blue-600 group-hover:text-blue-500 transition" />
            <span className="text-white font-semibold">Facebook</span>
            <span className="text-slate-400 text-sm group-hover:text-blue-400 transition">
              Yp Vin
            </span>
          </a>
        </div>

        <div className="pt-8 border-t border-slate-800">
          <p className="text-slate-500 text-sm">
            © 2025 Bounmayang Pavue. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs mt-2">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </section>
  );
}
