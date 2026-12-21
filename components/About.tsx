"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/portfolio-data";
import SectionHeader from "@/components/SectionHeader";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 py-12 md:py-16 px-4 sm:px-8 md:px-12 bg-[#e9e9e9] text-zinc-900"
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto w-full rounded-[2rem] md:rounded-[2.75rem] bg-white/90 border border-zinc-300/80 shadow-[0_8px_40px_rgba(0,0,0,0.03)] p-8 sm:p-12 md:p-16 flex flex-col gap-12"
      >
        <SectionHeader
          index="01"
          eyebrow="Profile"
          title="About"
          rightContent={
            <p className="text-sm text-zinc-500 max-w-xs font-light">
              B.Tech CSE (Data Science &amp; AI) · SRM University · Class of{" "}
              {profile.graduationYear}
            </p>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Side: Editorial Statement */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="text-3xl md:text-5xl font-light tracking-tight leading-[1.12] text-zinc-900">
              Data drives{" "}
              <span className="italic text-zinc-400">the insight.</span>
              <br />
              Product is <span className="font-medium">the goal.</span>
            </h3>
            <div className="w-16 h-px bg-zinc-300" />
          </div>

          {/* Right Side: Description & Stats */}
          <div className="lg:col-span-7 flex flex-col gap-8 text-base md:text-lg text-zinc-600 font-light leading-relaxed">
            <p>
              I am a final-year{" "}
              <strong className="text-zinc-900 font-medium">
                B.Tech Computer Science &amp; Engineering (Data Science &amp; AI)
              </strong>{" "}
              student at SRM University, Sonepat (graduating in 2027), with
              hands-on experience in Python, data pipelines, and computer-vision
              ML projects.
            </p>
            <p>
              Passionate about AI, data science, and machine learning, I focus
              on applying intelligent systems to real-world problems. I also
              co-founded{" "}
              <strong className="text-zinc-900 font-medium">
                Nexora Dev Studio
              </strong>
              , delivering scalable custom web platforms from technical
              architecture to deployment.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-zinc-200 pt-8">
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-light text-zinc-900">B.Tech</span>
                <span className="text-xs uppercase tracking-widest text-zinc-500">
                  CSE (Data Science &amp; AI) · Expected {profile.graduationYear}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-light text-zinc-900">
                  Tiruppur
                </span>
                <span className="text-xs uppercase tracking-widest text-zinc-500">
                  Tamil Nadu, India · SRM Sonepat
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Beyond Code / Hobbies Bar */}
        <div className="rounded-2xl border border-zinc-200 bg-[#e9e9e9]/55 px-6 py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-900" />
            <span className="text-xs uppercase tracking-[0.22em] text-zinc-600 font-medium">
              Beyond Code · Interests
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.hobbies.map((hobby) => (
              <span
                key={hobby}
                className="px-3.5 py-1 rounded-full border border-zinc-300 bg-white text-xs text-zinc-700"
              >
                {hobby}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
