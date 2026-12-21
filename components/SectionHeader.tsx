"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  rightContent?: ReactNode;
  borderClassName?: string;
}

export default function SectionHeader({
  index,
  eyebrow,
  title,
  rightContent,
  borderClassName = "border-zinc-200",
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col md:flex-row justify-between items-start md:items-end border-b ${borderClassName} pb-8 gap-6`}
    >
      <div className="flex flex-col gap-3">
        <div className="inline-flex items-center gap-2.5 w-fit">
          <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-zinc-900 text-white tracking-wider">
            {index}
          </span>
          <span className="text-xs uppercase tracking-[0.22em] text-zinc-500">
            {eyebrow}
          </span>
        </div>
        <h2 className="text-4xl md:text-6xl font-light text-zinc-900 tracking-tight font-(family-name:--font-outfit)">
          {title}
        </h2>
      </div>

      {rightContent && <div className="md:text-right">{rightContent}</div>}
    </motion.div>
  );
}
