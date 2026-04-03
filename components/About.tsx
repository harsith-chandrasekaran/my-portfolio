"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen py-24 px-8 md:px-12 bg-zinc-950 text-white flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left Side: Bold Typography */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6"
        >
          <h2 className="text-5xl md:text-7xl font-light tracking-tight leading-[1.1]">
            Code is just <span className="italic text-zinc-500">the tool.</span>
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
            I am a developer focused on building{" "}
            <strong className="text-zinc-200 font-medium">
              real-world systems
            </strong>{" "}
            and scalable products. Instead of just writing code, I approach
            engineering with a product-first mindset, ensuring that every
            feature delivers tangible impact.
          </p>
          <p className="leading-relaxed">
            My current exploration sits at the intersection of{" "}
            <strong className="text-zinc-200 font-medium">
              Artificial Intelligence
            </strong>{" "}
            and modern web technologies. I am driven by the goal of integrating
            intelligent, machine-learning-driven systems into seamless user
            applications.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-8 border-t border-zinc-800 pt-8">
            <div className="flex flex-col gap-1">
              <span className="text-3xl font-light text-white">B.Tech</span>
              <span className="text-sm uppercase tracking-widest text-zinc-500">
                Computer Science Engineering (with AI & DS )
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-3xl font-light text-white">Based</span>
              <span className="text-lg uppercase tracking-widest text-zinc-500">
                India 🇮🇳
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
