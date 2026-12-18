import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { TbX, TbPlayerPlayFilled, TbCheck, TbSparkles, TbBrandGithub, TbExternalLink } from "react-icons/tb";
import PosterArtwork from "./PosterArtwork";
import { PROJECT_THEMES } from "../data/storyChapters";

/**
 * Netflix-style Title Detail & Episode Breakdown modal for projects.
 */
export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!project) return null;

  const theme = PROJECT_THEMES[project.title] || {
    posterKey: "default",
    match: "98% Match",
    rating: project.tag,
    runtime: `${project.points.length} Episodes`,
    palette: { primary: "#E50914", secondary: "#F59E0B", highlight: "#10B981" },
    storyHook: project.summary,
    episodes: project.points.map((pt, idx) => ({
      ep: `E0${idx + 1}`,
      title: `Chapter ${idx + 1}`,
      duration: project.year,
      description: pt
    }))
  };

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.96 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{
          "--modal-accent": theme.palette.primary,
          "--modal-secondary": theme.palette.secondary
        }}
      >
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <TbX size={22} />
        </button>

        <div className="modal-hero-banner">
          <PosterArtwork posterKey={theme.posterKey} title={project.title} />
          <div className="modal-hero-vignette" />
          <div className="modal-hero-overlay">
            <span className="poster-original-badge">
              <TbSparkles size={14} /> PKFLIX ORIGINAL PRODUCTION
            </span>
            <h2 id="modal-project-title" className="modal-title">{project.title}</h2>
            <div className="modal-meta">
              <span className="match-score">{theme.match}</span>
              <span>{project.year}</span>
              <span className="meta-box">{project.tag}</span>
              <span className="meta-box">4K Architecture</span>
            </div>

            {(project.demoUrl || project.repoUrl) && (
              <div className="modal-hero-links">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-action-primary"
                  >
                    <TbExternalLink size={17} />
                    <span>Launch Live Demo</span>
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-action-secondary"
                  >
                    <TbBrandGithub size={17} />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-two-col">
            <div>
              <h3 className="modal-section-label">THE STORY</h3>
              <p className="modal-story-lead">{theme.storyHook}</p>
              <p className="modal-story-summary">{project.summary}</p>
            </div>
            <div className="modal-credits-box">
              <div>
                <span className="credits-key">Category:</span>{" "}
                <span className="credits-val">{project.category}</span>
              </div>
              <div>
                <span className="credits-key">Timeline:</span>{" "}
                <span className="credits-val">{project.year}</span>
              </div>
              <div>
                <span className="credits-key">Tech Stack:</span>
                <div className="modal-tech-list">
                  {project.tech.map((t) => (
                    <span className="modal-tech-pill" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="modal-episodes">
            <div className="episodes-header">
              <h3>Episodes &amp; Engineering Breakdown</h3>
              <span className="episodes-season">{theme.runtime}</span>
            </div>

            <div className="episodes-list">
              {theme.episodes.map((ep, idx) => (
                <div className="episode-row" key={ep.ep}>
                  <div className="episode-index">{idx + 1}</div>
                  <div className="episode-thumb">
                    <TbPlayerPlayFilled size={20} />
                    <span>{ep.ep}</span>
                  </div>
                  <div className="episode-info">
                    <div className="episode-title-bar">
                      <h4>{ep.title}</h4>
                      <span>{ep.duration}</span>
                    </div>
                    <p>{ep.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="modal-highlights">
              <h4>Key Verified Outcomes</h4>
              <ul>
                {project.points.map((point, idx) => (
                  <li key={idx}>
                    <TbCheck size={17} className="check-icon" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
