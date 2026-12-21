"use client";

import { motion } from "framer-motion";
import { skillCategories, technicalSkillGroups } from "@/lib/portfolio-data";
import SectionHeader from "@/components/SectionHeader";

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 py-20 md:py-24 px-8 md:px-12 bg-[#e9e9e9] text-zinc-900"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-14">
        <SectionHeader
          index="02"
          eyebrow="Technical Stack"
          title="Capabilities"
          borderClassName="border-zinc-300"
          rightContent={
            <p className="text-zinc-600 max-w-md text-sm md:text-base font-light">
              Machine learning, deep learning, Python data pipelines, SQL
              databases, and modern full-stack web engineering.
            </p>
          }
        />

        {/* Minimal Architectural 3-Column Grid directly on #e9e9e9 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-300 rounded-3xl overflow-hidden border border-zinc-300">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.7,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="bg-[#e9e9e9] p-8 md:p-10 flex flex-col justify-between gap-8 hover:bg-white/60 transition-colors duration-300"
            >
              <div className="flex flex-col gap-2">
                <span className="text-xs font-mono text-zinc-400">
                  0{idx + 1}
                </span>
                <h3 className="text-2xl font-light tracking-tight text-zinc-900">
                  {category.title}
                </h3>
                <p className="text-sm text-zinc-500 font-light">
                  {category.description}
                </p>
              </div>

              <ul className="flex flex-col gap-3">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm md:text-base font-light text-zinc-700"
                  >
                    <span className="w-1 h-1 rounded-full mt-2.5 shrink-0 bg-zinc-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Full Technical Skills Index */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 pt-2"
        >
          {technicalSkillGroups.map((group) => (
            <div
              key={group.label}
              className="flex flex-col gap-3 border-t border-zinc-300 pt-5"
            >
              <span className="text-xs uppercase tracking-widest text-zinc-500 font-medium">
                {group.label}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1 rounded-full border border-zinc-300/90 bg-white/60 text-zinc-800"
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
