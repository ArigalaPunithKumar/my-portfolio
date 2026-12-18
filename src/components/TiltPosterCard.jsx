import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { TbPlayerPlayFilled, TbInfoCircle, TbSparkles, TbBrandGithub, TbExternalLink } from "react-icons/tb";
import PosterArtwork from "./PosterArtwork";
import { PROJECT_THEMES } from "../data/storyChapters";

/**
 * Interactive 3D perspective tilt project poster card styled like a Netflix Original tile.
 * Responds to pointer coordinates with smooth 3D rotation and dynamic sheen.
 */
export default function TiltPosterCard({ project, onInspect }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const theme = PROJECT_THEMES[project.title] || {
    posterKey: "default",
    match: "97% Match",
    rating: project.tag,
    runtime: `${project.points.length} Chapters`,
    palette: {
      primary: "#E50914",
      secondary: "#F59E0B",
      highlight: "#10B981",
      surface: "linear-gradient(135deg, #241014 0%, #141414 100%)"
    }
  };

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 14;
    const rotateX = (0.5 - py) * 12;
    setTilt({
      rotateX,
      rotateY,
      glareX: Math.round(px * 100),
      glareY: Math.round(py * 100)
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  return (
    <motion.article
      ref={cardRef}
      className="poster-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onInspect(project)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      style={{
        "--card-primary": theme.palette.primary,
        "--card-secondary": theme.palette.secondary,
        "--card-highlight": theme.palette.highlight,
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
      }}
    >
      <div
        className="poster-glare"
        style={{
          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.18), transparent 55%)`
        }}
      />

      <div className="poster-media">
        <PosterArtwork posterKey={theme.posterKey} title={project.title} />
        <div className="poster-badge-row">
          <span className="poster-original-badge">
            <TbSparkles size={13} /> ORIGINAL
          </span>
          <span className="poster-year-pill">{project.year}</span>
        </div>
        <div className="poster-media-gradient" />
      </div>

      <div className="poster-body" style={{ background: theme.palette.surface }}>
        <div className="poster-meta-line">
          <span className="match-score">{theme.match}</span>
          <span className="meta-box">{theme.rating}</span>
          <span className="meta-runtime">{theme.runtime}</span>
        </div>

        <h3 className="poster-title">{project.title}</h3>
        <p className="poster-summary">{project.summary}</p>

        <div className="poster-tech-row">
          {project.tech.map((tech) => (
            <span className="poster-tech-chip" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        <div className="poster-actions">
          <button
            type="button"
            className="poster-play-btn"
            onClick={(e) => {
              e.stopPropagation();
              onInspect(project);
            }}
          >
            <TbPlayerPlayFilled size={15} />
            <span>Watch Case Study</span>
          </button>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="poster-info-btn"
              title="Open Live Demo"
              aria-label={`Live demo for ${project.title}`}
              onClick={(e) => e.stopPropagation()}
            >
              <TbExternalLink size={18} />
            </a>
          )}

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="poster-info-btn"
              title="View Source Code on GitHub"
              aria-label={`GitHub repository for ${project.title}`}
              onClick={(e) => e.stopPropagation()}
            >
              <TbBrandGithub size={18} />
            </a>
          )}

          <button
            type="button"
            className="poster-info-btn"
            aria-label={`More info on ${project.title}`}
            onClick={(e) => {
              e.stopPropagation();
              onInspect(project);
            }}
          >
            <TbInfoCircle size={19} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
