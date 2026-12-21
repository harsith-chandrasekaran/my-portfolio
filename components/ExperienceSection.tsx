"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  experiences,
  education,
  certifications,
} from "@/lib/portfolio-data";
import SectionHeader from "@/components/SectionHeader";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 py-20 md:py-24 px-8 md:px-12 bg-[#e9e9e9] text-zinc-900"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-14">
        <SectionHeader
          index="04"
          eyebrow="Journey & Credentials"
          title="Experience"
          borderClassName="border-zinc-300"
          rightContent={
            <Link
              href="/resume"
              className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-900 border-b border-zinc-400 hover:border-zinc-900 pb-0.5 transition-colors"
            >
              <span>Open full resume</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          }
        />

        {/* Experience Timeline directly on #e9e9e9 */}
        <div className="flex flex-col divide-y divide-zinc-300">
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
              className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
            >
              <div className="lg:col-span-4 flex flex-col gap-1.5">
                <span className="text-xs uppercase tracking-widest text-zinc-500 font-medium">
                  {item.period} · {item.type}
                </span>
                <h3 className="text-2xl font-light text-zinc-900">
                  {item.role}
                </h3>
                <p className="text-sm text-zinc-600 font-medium">
                  {item.organization}
                </p>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-4">
                <ul className="flex flex-col gap-2.5 text-zinc-600 font-light leading-relaxed">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="w-1 h-1 rounded-full bg-zinc-500 mt-2.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-1">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3.5 py-1 rounded-full border border-zinc-300 bg-white/60 text-zinc-700"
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-zinc-300 bg-white/75 p-8 flex flex-col gap-6">
            <span className="text-xs uppercase tracking-widest text-zinc-500 font-medium">
              Education
            </span>
            <div className="flex flex-col gap-6">
              {education.map((edu) => (
                <div
                  key={edu.institution}
                  className="flex flex-col gap-1 border-l-2 border-zinc-300 pl-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-lg font-medium text-zinc-900">
                      {edu.degree}
                    </h4>
                    <span className="text-xs text-zinc-500 font-medium">
                      {edu.period}
                    </span>
                  </div>
                  {edu.field && (
                    <p className="text-sm text-zinc-700">{edu.field}</p>
                  )}
                  <p className="text-sm text-zinc-500">
                    {edu.institution} · {edu.location}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-300 bg-white/75 p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-6">
              <span className="text-xs uppercase tracking-widest text-zinc-500 font-medium">
                Coursework &amp; Certifications
              </span>
              <div className="flex flex-col gap-5">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex flex-col gap-1 border-l-2 border-zinc-300 pl-4"
                  >
                    <h4 className="text-lg font-medium text-zinc-900">
                      {cert.title}
                    </h4>
                    <p className="text-sm text-zinc-600">
                      {cert.issuer} — {cert.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-900 w-fit group"
            >
              <span className="border-b border-zinc-400 group-hover:border-zinc-900 pb-0.5 transition-colors">
                Open printable resume
              </span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
