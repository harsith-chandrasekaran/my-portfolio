"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/portfolio-data";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen py-24 px-8 md:px-12 bg-zinc-950 text-white flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto w-full flex flex-col gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Side: Bold Typography */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              About Me
            </span>
            <h2 className="text-5xl md:text-7xl font-light tracking-tight leading-[1.1]">
              Data drives{" "}
              <span className="italic text-zinc-500">the insight.</span>
              <br />
              Product is <span className="font-medium text-white">the goal.</span>
            </h2>
            <div className="w-24 h-px bg-zinc-700 mt-4"></div>
          </motion.div>

          {/* Right Side: Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="flex flex-col gap-8 text-lg text-zinc-400"
          >
            <p className="leading-relaxed">
              I am a final-year{" "}
              <strong className="text-zinc-200 font-medium">
                B.Tech Computer Science &amp; Engineering (Data Science &amp; AI)
              </strong>{" "}
              student at SRM University, Sonepat (graduating in 2027), with
              hands-on experience in Python, data pipelines, and computer-vision
              ML projects.
            </p>
            <p className="leading-relaxed">
              Passionate about AI, data science, and machine learning, I am
              focused on applying intelligent systems to real-world problems. I
              also co-founded{" "}
              <strong className="text-zinc-200 font-medium">
                Nexora Dev Studio
              </strong>
              , delivering scalable custom web platforms from technical
              architecture to deployment.
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-zinc-800 pt-8">
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-light text-white">B.Tech</span>
                <span className="text-xs uppercase tracking-widest text-zinc-500">
                  CSE (Data Science &amp; AI) · Expected {profile.graduationYear}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-light text-white">Tiruppur</span>
                <span className="text-xs uppercase tracking-widest text-zinc-500">
                  Tamil Nadu, India · SRM Sonepat
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Beyond Code / Hobbies Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              Beyond Code
            </span>
            <h3 className="text-xl font-light text-white">
              Interests &amp; Hobbies
            </h3>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {profile.hobbies.map((hobby) => (
              <span
                key={hobby}
                className="px-4 py-1.5 rounded-full border border-zinc-700 text-sm text-zinc-300"
              >
                {hobby}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
