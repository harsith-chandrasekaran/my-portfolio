import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import ResumeActions from "@/components/ResumeActions";
import {
  certifications,
  education,
  experiences,
  profile,
  projects,
  technicalSkillGroups,
} from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Interactive and print-ready resume of Harsith Chandrasekaran — Aspiring Data Scientist & AI/ML Enthusiast.",
};

export default function ResumePage() {
  return (
    <main className="flex flex-col min-h-screen bg-[#e9e9e9] print:bg-white">
      <Navbar />

      <section className="pt-32 pb-24 px-6 md:px-12 print:pt-6 print:pb-6 print:px-0">
        <div className="max-w-5xl mx-auto flex flex-col gap-8">
          {/* Top Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>Back to Home</span>
            </Link>

            <div className="flex items-center gap-3">
              <ResumeActions />
            </div>
          </div>

          {/* Resume Sheet */}
          <article className="rounded-3xl border border-zinc-300 bg-white text-zinc-900 p-8 md:p-14 shadow-sm print:shadow-none print:border-none print:p-0 flex flex-col gap-10">
            {/* Resume Header */}
            <header className="border-b border-zinc-200 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex flex-col gap-2">
                <h1 className="text-4xl md:text-5xl font-light tracking-tight font-(family-name:--font-outfit)">
                  {profile.name}
                </h1>
                <p className="text-base md:text-lg font-medium text-zinc-600">
                  {profile.headline}
                </p>
              </div>

              <div className="flex flex-col sm:items-end gap-1 text-sm text-zinc-600">
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-zinc-900"
                >
                  {profile.email}
                </a>
                <a href={profile.phoneHref} className="hover:text-zinc-900">
                  {profile.phone}
                </a>
                <span>{profile.location}</span>
                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium text-zinc-700">
                  <Link
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline inline-flex items-center gap-0.5"
                  >
                    GitHub <ArrowUpRight className="w-3 h-3" />
                  </Link>
                  <Link
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline inline-flex items-center gap-0.5"
                  >
                    LinkedIn <ArrowUpRight className="w-3 h-3" />
                  </Link>
                  <Link
                    href={profile.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline inline-flex items-center gap-0.5"
                  >
                    Portfolio <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </header>

            {/* Summary */}
            <section className="flex flex-col gap-2">
              <h2 className="text-xs uppercase tracking-[0.25em] text-zinc-500 font-semibold">
                Summary
              </h2>
              <p className="text-zinc-700 leading-relaxed font-light">
                {profile.summary}
              </p>
            </section>

            {/* Experience */}
            <section className="flex flex-col gap-5">
              <h2 className="text-xs uppercase tracking-[0.25em] text-zinc-500 font-semibold border-b border-zinc-200 pb-2">
                Experience
              </h2>
              <div className="flex flex-col gap-6">
                {experiences.map((exp) => (
                  <div key={exp.id} className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-medium text-zinc-900">
                          {exp.role}
                        </h3>
                        <p className="text-sm text-zinc-600 font-medium">
                          {exp.organization}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-zinc-500">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="flex flex-col gap-1.5 text-sm text-zinc-700 font-light pl-4 list-disc">
                      {exp.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className="flex flex-col gap-5">
              <h2 className="text-xs uppercase tracking-[0.25em] text-zinc-500 font-semibold border-b border-zinc-200 pb-2">
                Projects
              </h2>
              <div className="flex flex-col gap-6">
                {projects.map((project) => (
                  <div key={project.slug} className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-medium text-zinc-900">
                        {project.title} — {project.subtitle}
                      </h3>
                      <span className="text-xs font-medium text-zinc-500">
                        {project.category}
                      </span>
                    </div>
                    <ul className="flex flex-col gap-1.5 text-sm text-zinc-700 font-light pl-4 list-disc">
                      {project.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Education & Coursework */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <section className="flex flex-col gap-4">
                <h2 className="text-xs uppercase tracking-[0.25em] text-zinc-500 font-semibold border-b border-zinc-200 pb-2">
                  Education
                </h2>
                <div className="flex flex-col gap-4">
                  {education.map((edu) => (
                    <div key={edu.institution} className="flex flex-col gap-0.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-sm font-semibold text-zinc-900">
                          {edu.degree}
                        </h3>
                        <span className="text-xs text-zinc-500">
                          {edu.period}
                        </span>
                      </div>
                      {edu.field && (
                        <p className="text-sm text-zinc-700">{edu.field}</p>
                      )}
                      <p className="text-xs text-zinc-500">
                        {edu.institution} · {edu.location}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="flex flex-col gap-4">
                <h2 className="text-xs uppercase tracking-[0.25em] text-zinc-500 font-semibold border-b border-zinc-200 pb-2">
                  Coursework &amp; Hobbies
                </h2>
                <div className="flex flex-col gap-3">
                  {certifications.map((cert) => (
                    <div key={cert.title} className="flex flex-col gap-0.5">
                      <h3 className="text-sm font-semibold text-zinc-900">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-zinc-600">
                        {cert.issuer} — {cert.focus}
                      </p>
                    </div>
                  ))}
                  <div className="pt-2">
                    <h3 className="text-xs uppercase tracking-widest text-zinc-500 font-medium mb-1">
                      Hobbies
                    </h3>
                    <p className="text-sm text-zinc-700 font-light">
                      {profile.hobbies.join(" · ")}
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Technical Skills */}
            <section className="flex flex-col gap-4">
              <h2 className="text-xs uppercase tracking-[0.25em] text-zinc-500 font-semibold border-b border-zinc-200 pb-2">
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {technicalSkillGroups.map((group) => (
                  <div key={group.label} className="flex flex-col gap-1">
                    <span className="text-xs font-semibold text-zinc-800">
                      {group.label}
                    </span>
                    <p className="text-sm text-zinc-600 font-light">
                      {group.skills.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </article>
        </div>
      </section>

      <Contact />
    </main>
  );
}
