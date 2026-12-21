"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCategory, projects } from "@/lib/portfolio-data";
import SectionHeader from "@/components/SectionHeader";

const categories: Array<"All" | ProjectCategory> = [
  "All",
  "AI & ML",
  "Computer Vision & IoT",
  "Full-Stack Web",
];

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

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="scroll-mt-24 py-12 md:py-16 px-4 sm:px-8 md:px-12 bg-[#e9e9e9] text-zinc-900"
    >
      <div className="max-w-7xl mx-auto rounded-[2rem] md:rounded-[2.75rem] bg-white/90 border border-zinc-300/80 shadow-[0_8px_40px_rgba(0,0,0,0.03)] p-8 sm:p-12 md:p-16 flex flex-col gap-12">
        <SectionHeader
          index="03"
          eyebrow="Selected Work"
          title="Projects"
          rightContent={
            <p className="text-zinc-500 max-w-sm text-sm md:text-base font-light">
              Applied machine learning dashboards, real-time computer vision
              pipelines, IoT simulations, and production web platforms.
            </p>
          }
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all cursor-pointer border ${
                  active
                    ? "bg-zinc-900 text-white border-zinc-900"
                    : "bg-[#e9e9e9]/50 text-zinc-700 border-zinc-300 hover:border-zinc-900 hover:text-zinc-900"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Boxes Grid (2 per row) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-3xl border border-zinc-200 bg-[#e9e9e9]/45 p-7 md:p-9 flex flex-col justify-between gap-7 hover:bg-white hover:border-zinc-900 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] transition-all duration-300"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] uppercase tracking-widest px-3 py-1 rounded-full bg-white border border-zinc-200 text-zinc-600 font-medium">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-zinc-400">
                    0{idx + 1} · {project.year}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl md:text-3xl font-light tracking-tight text-zinc-900 mb-1.5">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-zinc-500">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-zinc-600 font-light leading-relaxed text-sm md:text-base">
                  {project.description}
                </p>

                <ul className="flex flex-col gap-2 text-xs md:text-sm text-zinc-600 font-light">
                  {project.highlights.slice(0, 3).map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="w-1 h-1 rounded-full bg-zinc-400 mt-2 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-5 pt-5 border-t border-zinc-200/80">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 rounded-full border border-zinc-200 bg-white text-zinc-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  {project.githubUrl && (
                    <Link
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-zinc-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>View on GitHub</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  )}

                  {project.liveUrl && (
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-zinc-600 hover:text-zinc-900 border-b border-zinc-400 hover:border-zinc-900 pb-0.5 transition-colors"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
