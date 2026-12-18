"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  Variants,
  AnimatePresence,
} from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { profile } from "@/lib/portfolio-data";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowTooltip((prev) => !prev);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const containerVars: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const fadeUpVars: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col lg:flex-row px-8 md:px-12 pt-32 pb-12 overflow-hidden bg-[#e9e9e9]"
    >
      {/* Left Vertical Nav - Hidden on mobile */}
      <div className="hidden lg:block w-16 shrink-0 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-6 -rotate-90 whitespace-nowrap">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-sm font-medium tracking-widest text-zinc-400"
          >
            Data Science · AI &amp; ML
          </motion.span>
          <span className="w-100 h-px bg-black/10"></span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-sm font-medium tracking-widest text-zinc-400"
          >
            {new Date().getFullYear()}
          </motion.span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col justify-start lg:justify-between lg:flex-1 lg:pl-16 relative z-10 pt-2 lg:pt-0">
        <motion.div
          variants={containerVars}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-12 lg:gap-16"
        >
          {/* Stats */}
          <div className="flex flex-wrap gap-10 md:gap-16">
            <motion.div variants={fadeUpVars} className="flex flex-col">
              <span className="mr-16 text-2xl md:text-4xl font-light mb-2 text-zinc-400">
                B.Tech &apos;27
              </span>
            </motion.div>
            <motion.div variants={fadeUpVars} className="flex flex-col">
              <span className="text-2xl md:text-4xl font-light mb-2 text-zinc-400">
                AI &amp; ML
              </span>
            </motion.div>
          </div>

          {/* Heading */}
          <div className="flex flex-col lg:pt-10 md:pt-10 sm:pt-6 gap-6 max-w-2xl">
            <motion.h1
              variants={fadeUpVars}
              className="text-[70px] md:text-[150px] lg:text-[130px] leading-[0.85] font-extralight tracking-wide text-zinc-800 font-(family-name:--font-outfit)"
            >
              Hello
            </motion.h1>
            <motion.p
              variants={fadeUpVars}
              className="text-lg md:text-xl font-medium text-zinc-500 flex items-center gap-2"
            >
              <span className="w-6 h-px bg-zinc-400"></span>
              It&apos;s{" "}
              <span className="font-bold text-zinc-700">{profile.name}</span>
            </motion.p>
            <motion.p
              variants={fadeUpVars}
              className="text-base md:text-lg text-zinc-600 font-light leading-relaxed max-w-lg"
            >
              {profile.headline}. Building Python data pipelines, computer
              vision systems, and scalable custom web platforms.
            </motion.p>

            {/* Quick Navigation Actions */}
            <motion.div
              variants={fadeUpVars}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2 bg-zinc-900 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-zinc-800 transition-all cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 border border-zinc-400 text-zinc-800 px-6 py-3 rounded-full text-sm font-medium hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all"
              >
                <span>View Resume</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="flex items-center gap-2 text-sm font-medium mt-12 md:mt-16 lg:mt-0 text-zinc-600"
        >
          Scroll down
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </div>

      {/* Right Image Area */}
      <div className="relative mt-0 lg:absolute lg:inset-y-0 lg:right-0 w-full h-[50vh] md:h-[60vh] lg:h-full lg:w-[55%] z-0 lg:z-10 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="w-full h-full relative"
          style={{ y: imageY }}
        >
          <div className="absolute inset-0 bg-linear-to-t from-[#e9e9e9] via-transparent to-transparent z-10 lg:hidden"></div>
          <Image
            src="/my-new.png"
            alt="Harsith Portrait"
            fill
            priority
            className="object-contain object-bottom"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
        </motion.div>
      </div>

      {/* Quorvia Floating Badge */}
      <motion.div
        data-no-invert="true"
        initial={{ opacity: 0, scale: 0.9, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.7, type: "spring", bounce: 0.4 }}
        className="fixed bottom-6 right-6 md:absolute md:bottom-auto md:top-24 md:right-12 z-50 md:z-40 flex flex-col items-end gap-3 group"
      >
        <Link
          href={profile.quorviaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative h-14 bg-white/80 backdrop-blur-md border border-white/50 rounded-full flex items-center justify-center overflow-hidden transition-all duration-500 ease-[0.16,1,0.3,1] w-14 group-hover:w-40 hover:shadow-xl hover:shadow-black/5 hover:bg-white"
        >
          {/* Collapse logo (Q image) */}
          <span className="absolute inset-0 flex items-center justify-center transition-all duration-500 ease-in-out opacity-100 group-hover:opacity-0 group-hover:-translate-y-full transform p-3">
            <img
              src="/q-logo.png"
              alt="Quorvia Q Logo"
              className="w-full h-full object-contain"
            />
          </span>
          {/* Expand logo (Full Name image) */}
          <span className="absolute inset-0 flex items-center justify-center transition-all duration-500 ease-in-out opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transform p-3 px-5">
            <img
              src="/quorvia-logo.svg"
              alt="Quorvia Full Logo"
              className="w-full h-full object-contain"
            />
          </span>
        </Link>

        {/* Cloud tooltip */}
        <AnimatePresence>
          {showTooltip && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-36 h-auto bottom-full mb-2 md:bottom-auto md:top-full md:mt-2 mr-5 right-0 bg-zinc-900 text-white text-xs py-2.5 px-4 font-medium whitespace-normal shadow-2xl rounded-2xl rounded-br-sm md:rounded-br-2xl md:rounded-tr-sm pointer-events-none origin-bottom-right md:origin-top-right border border-zinc-800"
            >
              Click to know more about Quorvia Labs
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
