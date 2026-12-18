"use client";

import { motion } from "framer-motion";
import { skillCategories, technicalSkillGroups } from "@/lib/portfolio-data";

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-8 md:px-12 bg-[#e9e9e9]">
      <div className="max-w-7xl mx-auto flex flex-col gap-20">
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
              Technical Stack
            </span>
            <h2 className="text-5xl md:text-7xl font-light text-zinc-900 tracking-tight">
              Capabilities
            </h2>
          </div>
          <p className="text-zinc-600 max-w-md text-base md:text-lg font-light">
            Machine learning, deep learning, Python data pipelines, SQL
            databases, and modern full-stack web engineering.
          </p>
        </motion.div>

        {/* Highlight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.8,
                delay: idx * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`p-10 rounded-3xl border ${
                category.highlight
                  ? "bg-zinc-900 border-zinc-800 text-white shadow-xl"
                  : "bg-transparent border-zinc-300 text-zinc-900"
              }`}
            >
              <div className="flex flex-col h-full justify-between gap-10">
                <div className="flex flex-col gap-3">
                  <h3 className="text-2xl font-medium tracking-tight mb-1">
                    {category.title}
                  </h3>
                  <p
                    className={`text-sm ${
                      category.highlight ? "text-zinc-400" : "text-zinc-500"
                    }`}
                  >
                    {category.description}
                  </p>
                </div>

                <ul className="flex flex-col gap-4">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-3 text-base font-light ${
                        category.highlight ? "text-zinc-300" : "text-zinc-700"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                          category.highlight ? "bg-zinc-500" : "bg-zinc-400"
                        }`}
                      ></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full Technical Skills Index */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-zinc-300 bg-white/50 p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {technicalSkillGroups.map((group) => (
            <div key={group.label} className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-widest text-zinc-500 font-medium">
                {group.label}
              </span>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1 rounded-full border border-zinc-300 bg-white/70 text-zinc-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
