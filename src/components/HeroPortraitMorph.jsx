import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TbVolume,
  TbPlayerStopFilled,
  TbSparkles,
  TbCamera,
  TbMovie,
  TbWand,
  TbCode,
  TbCpu,
  TbRocket,
  TbDatabase
} from "react-icons/tb";

const ORBIT_SKILLS = [
  { label: "Full-Stack Dev", color: "#FF3B5C", icon: TbCode, pos: "badge-top-left" },
  { label: "React & Vite", color: "#FBBF24", icon: TbRocket, pos: "badge-top-right" },
  { label: "Node & MySQL", color: "#10B981", icon: TbDatabase, pos: "badge-mid-right" },
  { label: "Java & Python AI", color: "#E879F9", icon: TbCpu, pos: "badge-bottom-left" }
];

const EQ_HEIGHTS = [38, 82, 54, 96, 65, 88, 44, 92, 60, 78, 48, 85];

/**
 * Interactive full-body 3D animated character stage (rendered once at the top Hero).
 * Supports real browser voice synthesis (Web Speech API) + live equalizer +
 * synchronized subtitles + smooth photo-to-full-body-animation morph.
 */
export default function HeroPortraitMorph({
  name,
  photoUrl,
  skills,
  projects,
  autoSpeakTrigger
}) {
  const [mode, setMode] = useState("auto"); // "auto" | "animated" | "photo"
  const [phase, setPhase] = useState("animated"); // "photo" | "morphing" | "animated"
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeTopic, setActiveTopic] = useState("intro");
  const [spokenLine, setSpokenLine] = useState(
    "I'm a Full-Stack Developer building React, Node.js, Java, Python & AI systems."
  );
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const stageRef = useRef(null);
  const fallbackTimerRef = useRef(null);
  const prevAutoTriggerRef = useRef(0);

  const skillSummary = useMemo(() => {
    if (!skills?.groups) return "Java, Python, JavaScript, React, Node.js, and MySQL";
    return skills.groups
      .flatMap((g) => g.items)
      .slice(0, 14)
      .join(", ");
  }, [skills]);

  const projectSummary = useMemo(() => {
    if (!projects?.items) return "Campus Bridge LMS and Brain Tumor Classification";
    return projects.items.map((p) => p.title).join(", ");
  }, [projects]);

  const scripts = useMemo(
    () => ({
      intro: {
        caption:
          "Hi! I'm A Punith Kumar — I'm a Full-Stack Developer crafting scalable web apps & AI solutions.",
        speech: `Hi! I'm ${name}. I'm a Full-Stack Developer and Computer Science Engineering graduate. My core skills include ${skillSummary}. Click below to explore my featured projects including ${projectSummary}!`
      },
      skills: {
        caption: `Full-Stack Toolkit: ${skillSummary}`,
        speech: `I'm a Full-Stack Developer skilled in ${skillSummary}. I love combining clean frontend interfaces with reliable backends and practical AI.`
      },
      projects: {
        caption: `Featured Builds: ${projectSummary}`,
        speech: `I've built real-world projects including ${projectSummary}. Click any project card below to launch its live demo or inspect the architecture story.`
      }
    }),
    [name, skillSummary, projectSummary]
  );

  const stopVoice = useCallback(() => {
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speakTopic = useCallback(
    (topicKey = "intro") => {
      const selected = scripts[topicKey] || scripts.intro;
      setActiveTopic(topicKey);
      setSpokenLine(selected.caption);
      setMode("animated");
      setPhase("animated");

      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        setIsSpeaking(true);
        fallbackTimerRef.current = setTimeout(() => setIsSpeaking(false), 5500);
        return;
      }

      try {
        window.speechSynthesis.cancel();
        if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);

        const utterance = new SpeechSynthesisUtterance(selected.speech);
        utterance.rate = 1.02;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        const voices = window.speechSynthesis.getVoices();
        const preferred =
          voices.find(
            (v) =>
              v.lang.startsWith("en") &&
              /natural|google|microsoft|ravi|mark|david|daniel|guy/i.test(v.name)
          ) || voices.find((v) => v.lang.startsWith("en"));

        if (preferred) {
          utterance.voice = preferred;
        }

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => {
          setIsSpeaking(false);
          if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
        };
        utterance.onerror = () => {
          setIsSpeaking(false);
          if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
        };

        setIsSpeaking(true);
        window.speechSynthesis.speak(utterance);

        // Safety timeout in case a muted browser environment stalls speechSynthesis
        fallbackTimerRef.current = setTimeout(() => {
          setIsSpeaking(false);
        }, 16000);
      } catch {
        setIsSpeaking(true);
        fallbackTimerRef.current = setTimeout(() => setIsSpeaking(false), 5000);
      }
    },
    [scripts]
  );

  // Trigger voice cleanly when user clicks a Profile Gate card
  useEffect(() => {
    if (autoSpeakTrigger > 0 && autoSpeakTrigger !== prevAutoTriggerRef.current) {
      prevAutoTriggerRef.current = autoSpeakTrigger;
      speakTopic("intro");
    }
  }, [autoSpeakTrigger, speakTopic]);

  // Cleanup on unmount
  useEffect(() => () => stopVoice(), [stopVoice]);

  // Photo -> Full-Body Animation morph cycle when in auto mode
  useEffect(() => {
    if (isSpeaking || mode === "animated") {
      setPhase("animated");
      return undefined;
    }
    if (mode === "photo") {
      setPhase("photo");
      return undefined;
    }

    let t1;
    let t2;
    let t3;

    const runCycle = () => {
      setPhase("photo");
      t1 = setTimeout(() => setPhase("morphing"), 1500);
      t2 = setTimeout(() => setPhase("animated"), 2900);
      t3 = setTimeout(runCycle, 9000);
    };

    runCycle();
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [mode, isSpeaking]);

  const handleMouseMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      ry: (px - 0.5) * 14,
      rx: (0.5 - py) * 10
    });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  const isAnimatedVisible = phase === "animated";
  const isMorphing = phase === "morphing";

  return (
    <div
      ref={stageRef}
      className="portrait-morph-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Live Voice Callout + Audio Equalizer */}
      <motion.div
        className={`hero-speech-bubble ${isSpeaking ? "speaking" : ""}`}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="speech-top-row">
          <span className="speech-kicker">
            <span className={`speech-dot-pulse ${isSpeaking ? "active" : ""}`} />
            {isSpeaking ? "SPEAKING LIVE NOW" : "FULL-STACK VOICE INTRO"}
          </span>

          {isSpeaking ? (
            <button
              type="button"
              className="voice-mini-btn stop"
              onClick={stopVoice}
              aria-label="Stop voice introduction"
            >
              <TbPlayerStopFilled size={14} />
              <span>Stop</span>
            </button>
          ) : (
            <button
              type="button"
              className="voice-mini-btn play"
              onClick={() => speakTopic(activeTopic)}
              aria-label="Play voice introduction"
            >
              <TbVolume size={15} />
              <span>Hear Me Speak</span>
            </button>
          )}
        </div>

        <p className="speech-caption-text">{spokenLine}</p>

        {/* Animated Equalizer Soundwave */}
        <div className={`voice-eq-bars ${isSpeaking ? "active" : ""}`} aria-hidden="true">
          {EQ_HEIGHTS.map((h, i) => (
            <span
              key={i}
              className="eq-bar"
              style={{
                "--bar-h": `${h}%`,
                "--bar-delay": `${i * 0.08}s`
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Main Full-Body 3D Animated Character Card */}
      <motion.div
        className={`portrait-cinema-card fullbody ${isSpeaking ? "speaking-pulse" : ""}`}
        animate={{
          y: isSpeaking ? [0, -10, 0] : isAnimatedVisible ? [0, -6, 0] : 0,
          scale: isSpeaking ? [1, 1.018, 1] : 1
        }}
        transition={{
          y: { duration: isSpeaking ? 1.5 : 3.8, repeat: Infinity, ease: "easeInOut" },
          scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
        }}
        style={{
          transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
        }}
        onClick={() => (isSpeaking ? stopVoice() : speakTopic("intro"))}
        title="Click to hear Punith introduce himself"
      >
        <div className="portrait-glow-ring" aria-hidden="true" />

        <div className="portrait-frame-inner">
          {/* Original Portrait Layer */}
          <div className="portrait-layer photo-backdrop">
            <img
              src={photoUrl || "/assets/profile-photo.webp"}
              alt={`${name} real photograph`}
              className="portrait-img portrait-img-real"
            />
          </div>

          {/* Full-Body 3D Animated Character Layer */}
          <motion.div
            className="portrait-layer animated-layer"
            initial={false}
            animate={{
              clipPath:
                phase === "photo"
                  ? "inset(0% 0% 100% 0%)"
                  : "inset(0% 0% 0% 0%)",
              scale: isSpeaking ? 1.04 : isAnimatedVisible ? 1.01 : 1
            }}
            transition={{
              clipPath: { duration: isMorphing ? 1.35 : 0.65, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.6, ease: "easeOut" }
            }}
          >
            <img
              src="/assets/profile-fullbody-animated.jpg"
              alt={`${name} full-body 3D animated character`}
              className="portrait-img portrait-img-fullbody"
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

          {/* Voice Ripple Overlay when Speaking */}
          {isSpeaking && <div className="speaking-halo-overlay" aria-hidden="true" />}

          <div className="portrait-mode-chip">
            <TbSparkles size={14} />
            <span>
              {isSpeaking
                ? "I'M A FULL-STACK DEVELOPER"
                : phase === "photo"
                  ? "ORIGINAL PHOTO"
                  : isMorphing
                    ? "ANIMATING..."
                    : "3D FULL-BODY HERO"}
            </span>
          </div>
        </div>

        {/* Floating Orbiting Skill Badges */}
        {ORBIT_SKILLS.map((badge, idx) => {
          const Icon = badge.icon;
          return (
            <motion.div
              key={badge.label}
              className={`floating-dev-badge ${badge.pos} ${isSpeaking ? "lit" : ""}`}
              style={{ "--badge-accent": badge.color }}
              animate={{
                y: [0, idx % 2 === 0 ? -7 : 7, 0]
              }}
              transition={{
                duration: 2.8 + idx * 0.45,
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

      {/* Interactive Voice Topics + Visual Mode Switcher */}
      <div className="portrait-controls-stack">
        <div className="voice-topic-pills" role="group" aria-label="Voice introduction topics">
          <button
            type="button"
            className={`voice-topic-btn ${activeTopic === "intro" && isSpeaking ? "active" : ""}`}
            onClick={() => speakTopic("intro")}
          >
            <TbVolume size={15} />
            <span>Intro</span>
          </button>
          <button
            type="button"
            className={`voice-topic-btn ${activeTopic === "skills" && isSpeaking ? "active" : ""}`}
            onClick={() => speakTopic("skills")}
          >
            <TbCode size={15} />
            <span>Speak Skills</span>
          </button>
          <button
            type="button"
            className={`voice-topic-btn ${activeTopic === "projects" && isSpeaking ? "active" : ""}`}
            onClick={() => speakTopic("projects")}
          >
            <TbRocket size={15} />
            <span>Speak Projects</span>
          </button>
        </div>

        <div className="portrait-controls" role="group" aria-label="Portrait animation mode">
          <button
            type="button"
            className={`portrait-ctrl-btn ${mode === "auto" ? "active" : ""}`}
            onClick={() => {
              stopVoice();
              setMode("auto");
            }}
          >
            <TbWand size={14} />
            <span>Auto Morph</span>
          </button>
          <button
            type="button"
            className={`portrait-ctrl-btn ${mode === "animated" ? "active" : ""}`}
            onClick={() => setMode("animated")}
          >
            <TbMovie size={14} />
            <span>3D Hero</span>
          </button>
          <button
            type="button"
            className={`portrait-ctrl-btn ${mode === "photo" ? "active" : ""}`}
            onClick={() => {
              stopVoice();
              setMode("photo");
            }}
          >
            <TbCamera size={14} />
            <span>Photo</span>
          </button>
        </div>
      </div>
    </div>
  );
}
