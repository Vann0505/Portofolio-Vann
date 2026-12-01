
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { Project } from "../data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({
  project,
  onClose,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  // Project images
  const images = project
    ? project.images?.length
      ? project.images
      : [project.image]
    : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4 py-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/10 bg-base-900 p-6 sm:p-8"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 text-ink-400 hover:text-ink-100 transition-colors"
            >
              <X size={22} />
            </button>

            {/* Project Title */}
            <h3
              id="project-modal-title"
              className="font-display text-2xl font-semibold text-ink-100 pr-8"
            >
              {project.title}
            </h3>

            {/* Main Layout */}
            <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-[1.3fr_1fr] md:items-start">

              {/* LEFT: Project Images */}
              <div className="flex flex-col gap-4">
                {images.map((src, index) => (
                  <img
                    key={src + index}
                    src={src}
                    alt={`${project.title} preview ${index + 1}`}
                    loading="lazy"
                    className="w-full rounded-xl border border-white/10"
                  />
                ))}
              </div>

              {/* RIGHT: Project Information */}
              <div className="flex flex-col gap-7">

                {/* Overview */}
                <section>
                  <p className="mb-2 font-mono text-xs text-accent-violet">
                    Overview
                  </p>

                  <p className="text-sm leading-relaxed text-ink-400">
                    {project.details}
                  </p>
                </section>

                {/* Technologies */}
                <section>
                  <p className="mb-2 font-mono text-xs text-accent-violet">
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 px-2 py-1 font-mono text-xs text-accent-cyan"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>

                {/* Project Links */}
                <div className="flex flex-wrap gap-4">
                  {project.github !== "-" && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-ink-100 hover:border-white/30 hover:bg-white/5 transition-colors"
                    >
                      <Github size={16} />
                      GitHub
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-violet px-5 py-2.5 text-sm text-white hover:brightness-110 transition-all"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>

                {/* Technical Implementation */}
                {project.implementation &&
                  project.implementation.length > 0 && (
                    <section className="border-t border-white/10 pt-6">
                      <p className="mb-2 font-mono text-xs text-accent-violet">
                      </p>

                      <h4 className="mb-5 font-display text-lg font-semibold text-ink-100">
                        Technical Implementation
                      </h4>

                      <div className="flex flex-col gap-5">
                        {project.implementation.map((item, index) => (
                          <div key={index} className="flex gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-violet/10 font-mono text-xs text-accent-violet">
                              {String(index + 1).padStart(2, "0")}
                            </span>

                            <div>
                              <h5 className="mb-1 text-sm font-semibold text-ink-100">
                                {item.title}
                              </h5>

                              <p className="text-xs leading-relaxed text-ink-400">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                {/* Key Features */}
                {project.features &&
                  project.features.length > 0 && (
                    <section className="border-t border-white/10 pt-6">
                      <p className="mb-2 font-mono text-xs text-accent-violet">
                        CAPABILITIES
                      </p>

                      <h4 className="mb-5 font-display text-lg font-semibold text-ink-100">
                        Key Features
                      </h4>

                      <div className="flex flex-col gap-3">
                        {project.features.map((feature, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-2"
                          >
                            <CheckCircle2
                              size={16}
                              className="mt-0.5 shrink-0 text-accent-cyan"
                            />

                            <p className="text-xs leading-relaxed text-ink-300">
                              {feature}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
