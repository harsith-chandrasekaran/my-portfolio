"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  experiences,
  education,
  certifications,
} from "@/lib/portfolio-data";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-32 px-8 md:px-12 bg-zinc-950 text-white"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-zinc-800 pb-8 gap-8"
        >
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              Journey &amp; Credentials
            </span>
            <h2 className="text-5xl md:text-7xl font-light text-white tracking-tight">
              Experience
            </h2>
          </div>

          <Link
            href="/resume"
            className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-200 border-b border-zinc-500 hover:border-white pb-0.5 transition-colors"
          >
            <span>Open full resume</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* Experience Timeline */}
        <div className="flex flex-col divide-y divide-zinc-800/80">
          {experiences.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.7,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
            >
              <div className="lg:col-span-4 flex flex-col gap-1.5">
                <span className="text-xs uppercase tracking-widest text-zinc-500">
                  {item.period} · {item.type}
                </span>
                <h3 className="text-2xl font-light text-white">
                  {item.role}
                </h3>
                <p className="text-sm text-zinc-400 font-medium">
                  {item.organization}
                </p>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-4">
                <ul className="flex flex-col gap-2.5 text-zinc-300 font-light leading-relaxed">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 mt-2.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full border border-zinc-800 text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education & Coursework Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6">
          <div className="rounded-3xl border border-zinc-800 p-8 flex flex-col gap-6">
            <span className="text-xs uppercase tracking-widest text-zinc-500">
              Education
            </span>
            <div className="flex flex-col gap-6">
              {education.map((edu) => (
                <div
                  key={edu.institution}
                  className="flex flex-col gap-1 border-l border-zinc-800 pl-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-lg font-medium text-white">
                      {edu.degree}
                    </h4>
                    <span className="text-xs text-zinc-400">{edu.period}</span>
                  </div>
                  {edu.field && (
                    <p className="text-sm text-zinc-300">{edu.field}</p>
                  )}
                  <p className="text-sm text-zinc-500">
                    {edu.institution} · {edu.location}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800 p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-6">
              <span className="text-xs uppercase tracking-widest text-zinc-500">
                Coursework &amp; Certifications
              </span>
              <div className="flex flex-col gap-5">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex flex-col gap-1 border-l border-zinc-800 pl-4"
                  >
                    <h4 className="text-lg font-medium text-white">
                      {cert.title}
                    </h4>
                    <p className="text-sm text-zinc-400">
                      {cert.issuer} — {cert.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white w-fit group"
            >
              <span className="border-b border-zinc-700 group-hover:border-white pb-0.5">
                Open printable resume
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
