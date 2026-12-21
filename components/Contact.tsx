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
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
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
    <footer
      id="contact"
      className="scroll-mt-24 pt-12 pb-10 px-4 sm:px-8 md:px-12 bg-[#e9e9e9] text-zinc-900 print:hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Closing White Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[2rem] md:rounded-[2.75rem] bg-white/90 border border-zinc-300/80 shadow-[0_8px_40px_rgba(0,0,0,0.03)] px-8 py-16 md:px-16 md:py-24 flex flex-col items-center text-center gap-12"
        >
          <div className="flex flex-col items-center gap-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-zinc-900 text-white tracking-wider">
                05
              </span>
              <span className="text-xs uppercase tracking-[0.22em] text-zinc-500">
                What&apos;s Next?
              </span>
            </div>

            <h2 className="text-5xl sm:text-7xl lg:text-8xl font-light tracking-tighter leading-none text-zinc-900 font-(family-name:--font-outfit)">
              Let&apos;s connect.
            </h2>

            <p className="text-base md:text-xl text-zinc-600 max-w-2xl font-light">
              Open to Data Science, AI &amp; ML opportunities, technical
              collaborations, or custom web platform consulting via Nexora Dev
              Studio.
            </p>
          </div>

          <div className="flex flex-col items-center gap-8">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href={`mailto:${profile.email}`}
                className="group relative inline-flex items-center justify-center gap-3 bg-zinc-900 text-white px-9 py-4 rounded-full text-lg font-medium overflow-hidden transition-transform hover:scale-105 active:scale-95"
              >
                <span className="relative z-10">Say Hello</span>
                <div className="relative z-10 w-5 h-5 overflow-hidden flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4 absolute transition-transform duration-300 group-hover:translate-x-full group-hover:-translate-y-full" />
                  <ArrowUpRight className="w-4 h-4 absolute -translate-x-full translate-y-full transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
                </div>
                <div className="absolute inset-0 bg-zinc-800 transform scale-x-0 origin-left transition-transform group-hover:scale-x-100 ease-out duration-300" />
              </Link>

              <Link
                href="/resume"
                className="inline-flex items-center justify-center gap-2 border border-zinc-300 bg-[#e9e9e9]/50 text-zinc-900 px-8 py-4 rounded-full text-base font-light hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-colors"
              >
                <span>View Resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-600">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 hover:text-zinc-900 transition-colors"
              >
                <Mail className="w-4 h-4 text-zinc-500" />
                <span>{profile.email}</span>
              </a>
              <a
                href={profile.phoneHref}
                className="inline-flex items-center gap-2 hover:text-zinc-900 transition-colors"
              >
                <Phone className="w-4 h-4 text-zinc-500" />
                <span>{profile.phone}</span>
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-zinc-500" />
                <span>{profile.location}</span>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-full border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all duration-300 group"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
              </Link>
              <Link
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-full border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all duration-300 group"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
              </Link>
              <Link
                href={profile.twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-full border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all duration-300 group"
                aria-label="Twitter"
              >
                <TwitterIcon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Minimal Footer Strip on #e9e9e9 */}
        <div className="px-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs md:text-sm text-zinc-500">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {footerSections.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleSectionScroll(e, item.id)}
                className="hover:text-zinc-900 transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/resume"
              className="hover:text-zinc-900 transition-colors"
            >
              Resume
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
