import React from "react";
import { motion } from "framer-motion";
import { TbPlayerPlayFilled, TbUserCheck, TbCode, TbCompass } from "react-icons/tb";
import { VIEWER_PROFILES } from "../data/storyChapters";

const ICON_MAP = {
  recruiter: TbUserCheck,
  engineer: TbCode,
  explorer: TbCompass
};

/**
 * Netflix-style "Who's Watching?" viewer selection screen.
 * Allows visitors to tailor the hero spotlight note or skip straight in.
 */
export default function ProfileGate({ name, onSelectProfile }) {
  return (
    <motion.div
      className="profile-gate"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.45 } }}
    >
      <div className="gate-top-ribbon">
        <span className="brand-wordmark">
          PK<span className="brand-dot">FLIX</span>
        </span>
        <span className="gate-edition">PORTFOLIO EDITION • 2026</span>
      </div>

      <motion.div
        className="gate-center"
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="gate-kicker">NOW STREAMING: {name.toUpperCase()}</p>
        <h1 className="gate-title">Who&apos;s watching today?</h1>

        <div className="gate-profiles">
          {VIEWER_PROFILES.map((profile, idx) => {
            const Icon = ICON_MAP[profile.id] || TbUserCheck;
            return (
              <motion.button
                key={profile.id}
                type="button"
                className="gate-profile-card"
                onClick={() => onSelectProfile(profile)}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 * idx + 0.15 }}
                whileHover={{ y: -8, scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                style={{ "--avatar-color": profile.color, "--avatar-accent": profile.accent }}
              >
                <div className="gate-avatar">
                  <Icon size={44} />
                  <span className="gate-avatar-smile" />
                </div>
                <span className="gate-profile-name">{profile.label}</span>
                <span className="gate-profile-sub">{profile.subtitle}</span>
              </motion.button>
            );
          })}
        </div>

        <button
          type="button"
          className="gate-skip-btn"
          onClick={() => onSelectProfile(VIEWER_PROFILES[0])}
        >
          <TbPlayerPlayFilled size={16} />
          <span>Enter Theater Directly</span>
        </button>
      </motion.div>
    </motion.div>
  );
}
