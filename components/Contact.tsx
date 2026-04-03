"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.34 6-1.53 6-6.76a5.2 5.2 0 0 0-1.4-3.6 5.1 5.1 0 0 0-.1-3.5s-1.1-.3-3.5 1.4a11.9 11.9 0 0 0-6 0C6.5 2.1 5.4 2.4 5.4 2.4a5.1 5.1 0 0 0-.1 3.5 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3 6.4 6 6.76-.7.6-1.1 1.7-1.1 3.24V22" />
    <path d="M9 20.1C5 21.5 3 19 3 19" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32 px-8 md:px-12 bg-zinc-950 text-white flex flex-col items-center justify-center relative overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-zinc-800 to-transparent"></div>

      <div className="max-w-5xl mx-auto w-full flex flex-col items-center text-center gap-16 z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-6 text-center"
        >
          <span className="uppercase tracking-widest text-zinc-500 text-sm font-medium">
            What&apos;s Next?
          </span>
          <h2 className="text-6xl md:text-8xl lg:text-[100px] font-light tracking-tighter leading-none mb-4">
            Let&apos;s connect.
          </h2>
          <p className="text-xl text-zinc-400 max-w-xl font-light">
            Whether you have a product in mind, need a developer, or just want
            to chat about intelligent systems.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-8"
        >
          <Link
            href="mailto:harsithchandrasekar24@gmail.com"
            className="group relative inline-flex items-center justify-center gap-3 bg-white text-zinc-950 px-10 py-5 rounded-full text-xl font-medium overflow-hidden transition-transform hover:scale-105 active:scale-95"
          >
            <span className="relative z-10">Say Hello</span>
            <div className="relative z-10 w-6 h-6 overflow-hidden flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 absolute transition-transform duration-300 group-hover:translate-x-full group-hover:-translate-y-full" />
              <ArrowUpRight className="w-5 h-5 absolute -translate-x-full translate-y-full transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
            </div>
            <div className="absolute inset-0 bg-zinc-200 transform scale-x-0 origin-left transition-transform group-hover:scale-x-100 ease-out duration-300"></div>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="https://github.com/harsith-chandrasekaran"
              target="_blank"
              className="p-4 rounded-full border border-zinc-800 bg-zinc-950 text-white hover:bg-white hover:text-zinc-950 transition-all duration-300 group"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            </Link>
            <Link
              href="https://www.linkedin.com/in/harsith-chandrasekaran-492a66298/"
              target="_blank"
              className="p-4 rounded-full border border-zinc-800 bg-zinc-950 text-white hover:bg-white hover:text-zinc-950 transition-all duration-300 group"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            </Link>
            <Link
              href="https://x.com/harsithchand"
              target="_blank"
              className="p-4 rounded-full border border-zinc-800 bg-zinc-950 text-white hover:bg-white hover:text-zinc-950 transition-all duration-300 group"
              aria-label="Twitter"
            >
              <TwitterIcon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            </Link>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 w-full flex justify-center items-center py-8 border-t border-zinc-900 text-sm text-zinc-500"
        >
          <p>
            © {new Date().getFullYear()} Harsith Chandrasekaran. All rights
            reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
