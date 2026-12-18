"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCategory, projects } from "@/lib/portfolio-data";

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
    <section id="projects" className="py-32 px-8 md:px-12 bg-[#e9e9e9]">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-zinc-300 pb-8 gap-8"
        >
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              Selected Work
            </span>
            <h2 className="text-5xl md:text-7xl font-light text-zinc-900 tracking-tight">
              Projects
            </h2>
          </div>

          <p className="text-zinc-600 max-w-md text-base md:text-right font-light">
            Applied machine learning dashboards, real-time computer vision
            pipelines, IoT simulations, and production web platforms.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-3">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer border ${
                  active
                    ? "bg-zinc-900 text-white border-zinc-900"
                    : "bg-transparent text-zinc-700 border-zinc-300 hover:border-zinc-900 hover:text-zinc-900"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Boxes Grid (2 per row) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.7,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-3xl border border-zinc-300 bg-white/60 backdrop-blur-sm p-8 md:p-10 flex flex-col justify-between gap-8 hover:bg-zinc-900 hover:border-zinc-900 hover:text-white transition-all duration-500"
            >
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs uppercase tracking-widest text-zinc-500 group-hover:text-zinc-400">
                    {project.category}
                  </span>
                  <span className="text-xs font-medium text-zinc-400 group-hover:text-zinc-500">
                    0{idx + 1} · {project.year}
                  </span>
                </div>

                <div>
                  <h3 className="text-3xl font-light tracking-tight text-zinc-900 group-hover:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-zinc-500 group-hover:text-zinc-300">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-zinc-600 group-hover:text-zinc-300 font-light leading-relaxed text-sm md:text-base">
                  {project.description}
                </p>

                <ul className="flex flex-col gap-2 text-xs md:text-sm text-zinc-600 group-hover:text-zinc-400 font-light">
                  {project.highlights.slice(0, 3).map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 group-hover:bg-zinc-600 mt-1.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-6 pt-4 border-t border-zinc-200 group-hover:border-zinc-800">
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 rounded-full border border-zinc-300 text-zinc-700 group-hover:border-zinc-700 group-hover:text-zinc-300 transition-colors"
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
                      className="inline-flex items-center gap-2 text-sm font-medium text-zinc-900 group-hover:text-white"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span className="border-b border-current pb-0.5">
                        View on GitHub
                      </span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  )}

                  {project.liveUrl && (
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 hover:underline"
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
