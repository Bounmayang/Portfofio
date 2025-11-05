// components/Hero.tsx
import Image from "next/image";
import profilePic from "@/public/images/picture1.jpg"; 

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Profile image in circle frame */}
        <div className="mb-8">
          <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-500 p-[3px] shadow-lg">
            <div className="w-full h-full rounded-full bg-slate-900 overflow-hidden relative">
              <Image
                src={profilePic}
                alt="Profile picture"
                fill
                className="object-contain rounded-full"
                priority
              />
            </div>
          </div>
        </div>

        {/* Name & description */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
          Hi, I'm{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
            Bounmayang Pavue
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 mb-8">
          Full Stack Developer | Web Designer | Problem Solver
        </p>

        {/* Buttons */}
        <div className="flex gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-slate-600 hover:border-blue-500 text-white rounded-lg font-semibold transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
