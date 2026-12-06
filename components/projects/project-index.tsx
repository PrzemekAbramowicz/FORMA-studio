"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useState } from "react";
import { categories, type Category, type Project } from "@/types/project";
import { ProjectCard } from "./project-card";

const filters = ["Wszystkie", ...categories] as const;
type Filter = Category | "Wszystkie";

export function ProjectIndex({ projects }: { projects: readonly Project[] }) {
  const [filter, setFilter] = useState<Filter>("Wszystkie");
  const reduce = usePrefersReducedMotion();
  const visible =
    filter === "Wszystkie" ? projects : projects.filter((project) => project.category === filter);

  return (
    <section className="shell portfolio" aria-label="Katalog realizacji">
      <div className="filter-bar">
        <div className="filter-options" role="group" aria-label="Filtruj według kategorii">
          {filters.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="filter-count" role="status">
          Liczba projektów: {visible.length}
        </p>
      </div>
      <h2 className="sr-only">Projekty</h2>
      <div className="portfolio-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, index) => (
            <motion.div
              key={project.slug}
              layout={reduce ? false : "position"}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                y: reduce ? 0 : -8,
                pointerEvents: "none",
                transition: { duration: reduce ? 0 : 0.18 },
              }}
              transition={{
                duration: reduce ? 0 : 0.38,
                delay: reduce ? 0 : index * 0.045,
                ease: [0.22, 1, 0.36, 1],
                layout: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
              }}
            >
              <ProjectCard project={project} sizes="(max-width: 760px) 92vw, 46vw" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
