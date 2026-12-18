import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { TbSparkles, TbCamera, TbMovie, TbWand, TbCode, TbCpu, TbRocket } from "react-icons/tb";

const FLOATING_BADGES = [
  { label: "Full-Stack Dev", color: "#E50914", icon: TbCode, pos: "badge-top-left" },
  { label: "React & Node.js", color: "#F59E0B", icon: TbRocket, pos: "badge-mid-right" },
  { label: "AI & Python", color: "#10B981", icon: TbCpu, pos: "badge-bottom-left" }
];

/**
 * Interactive top-of-page portrait stage that transforms the user's real photo
 * into a stylized 3D animated character with a cinema scan-sweep, floating skill pills,
 * and an animated first-person speech bubble ("I am a Full-Stack Developer").
 */
export default function HeroPortraitMorph({ name, photoUrl }) {
  const [mode, setMode] = useState("auto"); // "auto" | "animated" | "photo"
  const [phase, setPhase] = useState("morphing"); // "photo" | "morphing" | "animated"
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const stageRef = useRef(null);

  useEffect(() => {
    if (mode === "animated") {
      setPhase("animated");
      return undefined;
    }
    if (mode === "photo") {
      setPhase("photo");
      return undefined;
    }

    let timerA;
    let timerB;
    let timerC;

    const runCycle = () => {
      setPhase("photo");
      timerA = setTimeout(() => {
        setPhase("morphing");
      }, 1700);
      timerB = setTimeout(() => {
        setPhase("animated");
      }, 3100);
      timerC = setTimeout(() => {
        runCycle();
      }, 8200);
    };

    runCycle();

    return () => {
      clearTimeout(timerA);
      clearTimeout(timerB);
      clearTimeout(timerC);
    };
  }, [mode]);

  const handleMouseMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      ry: (px - 0.5) * 12,
      rx: (0.5 - py) * 10
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const isAnimatedVisible = phase === "animated";
  const isMorphing = phase === "morphing";

  return (
    <div
      ref={stageRef}
      className="portrait-morph-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Animated Speech Callout Bubble */}
      <motion.div
        className="hero-speech-bubble"
        initial={{ opacity: 0, y: 12, scale: 0.92 }}
        animate={{
          opacity: 1,
          y: [0, -5, 0],
          scale: isAnimatedVisible || isMorphing ? 1.03 : 0.98
        }}
        transition={{
          y: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
          opacity: { duration: 0.5 },
          scale: { duration: 0.35 }
        }}
      >
        <span className="speech-dot-pulse" />
        <div className="speech-text-wrap">
          <span className="speech-kicker">
            {phase === "photo" ? "REAL CREATOR" : "ANIMATED HERO MODE"}
          </span>
          <div className="speech-type-line">
            <TypeAnimation
              sequence={[
                "Hi! I am a Full-Stack Developer 🚀",
                2000,
                "Turning ideas into React & Node apps",
                2000,
                "Building AI & Scalable Systems",
                2000
              ]}
              wrapper="span"
              speed={46}
              repeat={Infinity}
            />
          </div>
        </div>
      </motion.div>

      {/* Main 3D Morphing Portrait Frame */}
      <motion.div
        className="portrait-cinema-card"
        animate={{
          y: isAnimatedVisible ? [0, -8, 0] : 0
        }}
        transition={{
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
        }}
        onClick={() =>
          setMode((prev) =>
            prev === "auto" ? "animated" : prev === "animated" ? "photo" : "auto"
          )
        }
        title="Click to switch between Auto Transform, Animated Hero, and Real Photo"
      >
        <div className="portrait-glow-ring" aria-hidden="true" />

        <div className="portrait-frame-inner">
          {/* Layer 1: Original Real Photograph */}
          <div className="portrait-layer photo-backdrop">
            <img
              src={photoUrl || "/assets/profile-photo.webp"}
              alt={`${name} real photograph`}
              className="portrait-img portrait-img-real"
            />
          </div>

          {/* Layer 2: Stylized 3D Animated Character Reveal */}
          <motion.div
            className="portrait-layer animated-layer"
            initial={false}
            animate={{
              clipPath:
                phase === "photo"
                  ? "inset(0% 0% 100% 0%)"
                  : "inset(0% 0% 0% 0%)",
              scale: isAnimatedVisible ? 1.03 : 1
            }}
            transition={{
              clipPath: { duration: isMorphing ? 1.35 : 0.65, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.7, ease: "easeOut" }
            }}
          >
            <img
              src="/assets/profile-animated.jpg"
              alt={`${name} animated developer character`}
              className="portrait-img portrait-img-animated"
            />
          </motion.div>

          {/* Laser Scan Beam during Photo -> Animation Morph */}
          <AnimatePresence>
            {isMorphing && (
              <motion.div
                className="morph-scan-beam"
                initial={{ top: "0%", opacity: 0 }}
                animate={{ top: "100%", opacity: [0, 1, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </AnimatePresence>

          {/* Status Overlay Chip */}
          <div className="portrait-mode-chip">
            <TbSparkles size={14} />
            <span>
              {phase === "photo"
                ? "ORIGINAL PHOTO"
                : isMorphing
                  ? "TRANSFORMING..."
                  : "ANIMATED EDITION"}
            </span>
          </div>
        </div>

        {/* Floating Developer Badges */}
        {FLOATING_BADGES.map((badge, idx) => {
          const Icon = badge.icon;
          return (
            <motion.div
              key={badge.label}
              className={`floating-dev-badge ${badge.pos}`}
              style={{ "--badge-accent": badge.color }}
              animate={{
                y: [0, idx % 2 === 0 ? -7 : 7, 0]
              }}
              transition={{
                duration: 3 + idx * 0.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Icon size={15} />
              <span>{badge.label}</span>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Interactive Switcher Controls */}
      <div className="portrait-controls" role="group" aria-label="Portrait animation mode">
        <button
          type="button"
          className={`portrait-ctrl-btn ${mode === "auto" ? "active" : ""}`}
          onClick={() => setMode("auto")}
        >
          <TbWand size={15} />
          <span>Auto Morph</span>
        </button>
        <button
          type="button"
          className={`portrait-ctrl-btn ${mode === "animated" ? "active" : ""}`}
          onClick={() => setMode("animated")}
        >
          <TbMovie size={15} />
          <span>Animated</span>
        </button>
        <button
          type="button"
          className={`portrait-ctrl-btn ${mode === "photo" ? "active" : ""}`}
          onClick={() => setMode("photo")}
        >
          <TbCamera size={15} />
          <span>Real Photo</span>
        </button>
      </div>
    </div>
  );
}
