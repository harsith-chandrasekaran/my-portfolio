"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/portfolio-data";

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

const footerSections = [
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
];

export default function Contact() {
  const pathname = usePathname();

  const handleSectionScroll = (e: React.MouseEvent, id: string) => {
    if (pathname === "/") {
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="contact"
      className="py-32 px-8 md:px-12 bg-zinc-950 text-white flex flex-col items-center justify-center relative overflow-hidden print:hidden"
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
          <p className="text-xl text-zinc-400 max-w-2xl font-light">
            Open to Data Science, AI &amp; ML opportunities, technical
            collaborations, or custom web platform consulting via Nexora Dev
            Studio.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-8"
        >
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={`mailto:${profile.email}`}
              className="group relative inline-flex items-center justify-center gap-3 bg-white text-zinc-950 px-10 py-5 rounded-full text-xl font-medium overflow-hidden transition-transform hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">Say Hello</span>
              <div className="relative z-10 w-6 h-6 overflow-hidden flex items-center justify-center">
                <ArrowUpRight className="w-5 h-5 absolute transition-transform duration-300 group-hover:translate-x-full group-hover:-translate-y-full" />
                <ArrowUpRight className="w-5 h-5 absolute -translate-x-full translate-y-full transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
              </div>
              <div className="absolute inset-0 bg-zinc-200 transform scale-x-0 origin-left transition-transform group-hover:scale-x-100 ease-out duration-300"></div>
            </Link>

            <Link
              href="/resume"
              className="inline-flex items-center justify-center gap-2 border border-zinc-700 text-zinc-200 px-8 py-5 rounded-full text-lg font-light hover:bg-zinc-900 hover:border-zinc-500 transition-colors"
            >
              <span>View Resume</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Direct contact details */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-400">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-zinc-500" />
              <span>{profile.email}</span>
            </a>
            <a
              href={profile.phoneHref}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-zinc-500" />
              <span>{profile.phone}</span>
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-zinc-500" />
              <span>{profile.location}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full border border-zinc-800 bg-zinc-950 text-white hover:bg-white hover:text-zinc-950 transition-all duration-300 group"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            </Link>
            <Link
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full border border-zinc-800 bg-zinc-950 text-white hover:bg-white hover:text-zinc-950 transition-all duration-300 group"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            </Link>
            <Link
              href={profile.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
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
          className="mt-8 w-full flex flex-col sm:flex-row justify-between items-center gap-4 py-8 border-t border-zinc-900 text-sm text-zinc-500"
        >
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {footerSections.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleSectionScroll(e, item.id)}
                className="hover:text-zinc-300 transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/resume"
              className="hover:text-zinc-300 transition-colors"
            >
              Resume
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
