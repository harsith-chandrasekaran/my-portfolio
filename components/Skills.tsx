"use client";

import { motion } from "framer-motion";

const skillsData = [
  {
    title: "Web Development",
    description: "Full Stack",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    highlight: true,
  },
  {
    title: "AI & Machine Learning",
    description: "Foundations and practical exploration",
    items: [
      "AI Integrations",
      "Intelligent Systems",
      "Data Structures",
      "Algorithms",
    ],
    highlight: true,
  },
  {
    title: "Core Philosophy",
    description: "Mindset and approach",
    items: [
      "Problem Solving",
      "System Design Thinking",
      "Product-Oriented Development",
      "Scalability",
    ],
    highlight: false,
  },
];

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
          <h2 className="text-5xl md:text-7xl font-light text-zinc-900 tracking-tight">
            Capabilities
          </h2>
          <p className="text-zinc-500 max-w-sm text-lg">
            A blend of modern web engineering, intelligent system integration,
            and rigorous problem-solving.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((category, idx) => (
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
              className={`p-10 rounded-3xl border ${category.highlight ? "bg-zinc-900 border-zinc-800 text-white shadow-xl" : "bg-transparent border-zinc-300 text-zinc-900"}`}
            >
              <div className="flex flex-col h-full justify-between gap-12">
                <div className="flex flex-col gap-3">
                  <h3 className="text-2xl font-medium tracking-tight mb-2">
                    {category.title}
                  </h3>
                  <p
                    className={`text-sm ${category.highlight ? "text-zinc-400" : "text-zinc-500"}`}
                  >
                    {category.description}
                  </p>
                </div>

                <ul className="flex flex-col gap-4">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className={`flex items-center gap-3 text-lg font-light ${category.highlight ? "text-zinc-300" : "text-zinc-700"}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${category.highlight ? "bg-zinc-600" : "bg-zinc-400"}`}
                      ></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
