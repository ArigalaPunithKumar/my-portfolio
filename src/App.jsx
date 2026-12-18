import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  TbPlayerPlayFilled,
  TbInfoCircle,
  TbDownload,
  TbChevronLeft,
  TbChevronRight,
  TbAward,
  TbExternalLink,
  TbBrandGithub,
  TbBrandLinkedin,
  TbMail,
  TbPhone,
  TbCode,
  TbSparkles,
  TbFlame,
  TbUsers
} from "react-icons/tb";
import portfolioData from "./portfolio-data.json";
import CinemaStage3D from "./components/CinemaStage3D";
import HeroPortraitMorph from "./components/HeroPortraitMorph";
import ProfileGate from "./components/ProfileGate";
import TiltPosterCard from "./components/TiltPosterCard";
import ProjectModal from "./components/ProjectModal";
import {
  VIEWER_PROFILES,
  SKILL_CARD_PALETTES,
  CERT_BADGE_COLORS,
  SEASON_THEMES
} from "./data/storyChapters";

gsap.registerPlugin(ScrollTrigger);

function getContactIcon(href) {
  if (href.includes("github.com")) return <TbBrandGithub size={24} />;
  if (href.includes("linkedin.com")) return <TbBrandLinkedin size={24} />;
  if (href.includes("leetcode.com")) return <TbCode size={24} />;
  if (href.startsWith("mailto:")) return <TbMail size={24} />;
  if (href.startsWith("tel:")) return <TbPhone size={24} />;
  return <TbExternalLink size={24} />;
}

export default function App() {
  const [portfolio, setPortfolio] = useState(portfolioData);
  const [leetcodeCount, setLeetcodeCount] = useState(null);
  const [activeSection, setActiveSection] = useState("home");
  const [projectFilter, setProjectFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [autoSpeakTrigger, setAutoSpeakTrigger] = useState(0);
  const [activeProfile, setActiveProfile] = useState(() => {
    try {
      const savedId = sessionStorage.getItem("portfolio_viewer_profile");
      return VIEWER_PROFILES.find((p) => p.id === savedId) || null;
    } catch {
      return null;
    }
  });
  const [showGate, setShowGate] = useState(() => {
    try {
      return !sessionStorage.getItem("portfolio_viewer_profile");
    } catch {
      return true;
    }
  });
  const [isScrolled, setIsScrolled] = useState(false);

  const rootRef = useRef(null);
  const topRowRef = useRef(null);
  const certRowRef = useRef(null);

  useEffect(() => {
    document.title = `${portfolioData.identity.name} | Developer Portfolio`;
    const controller = new AbortController();

    fetch("/portfolio-data.json", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.identity?.name) {
          setPortfolio(data);
        }
      })
      .catch(() => {});

    fetch("https://alfa-leetcode-api.onrender.com/arigalapunith0081/solved", {
      signal: controller.signal
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        const candidates = [data.solvedProblem, data.totalSolved, data.solved, data.total_solved];
        const found = candidates.find(
          (val) => Number.isFinite(Number(val)) && val !== null && val !== ""
        );
        if (found !== undefined) setLeetcodeCount(Number(found));
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (showGate) {
      document.body.style.overflow = "hidden";
    } else if (!selectedProject) {
      document.body.style.overflow = "";
    }
    return () => {
      if (!selectedProject) {
        document.body.style.overflow = "";
      }
    };
  }, [showGate, selectedProject]);

  useEffect(() => {
    if (!portfolio) return undefined;
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [portfolio]);

  // GSAP Cinema entrance & ScrollTrigger row animations
  useEffect(() => {
    if (!portfolio || showGate) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform"
      });

      gsap.utils.toArray(".cinema-row-reveal").forEach((sectionEl) => {
        gsap.from(sectionEl, {
          y: 42,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 86%",
            once: true
          }
        });
      });

      gsap.utils.toArray(".stat-number").forEach((el) => {
        const raw = el.dataset.target;
        if (!raw || raw === "—") return;
        const target = parseFloat(raw);
        if (!Number.isFinite(target)) return;
        const isDecimal = String(raw).includes(".");
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.35,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = isDecimal
              ? counter.val.toFixed(1)
              : Math.round(counter.val).toString();
          }
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [portfolio, showGate, leetcodeCount]);

  const navItems = useMemo(() => {
    if (!portfolio?.navigation) return [];
    return portfolio.navigation.filter(
      (item) => item.href !== "#experience" || Boolean(portfolio.experience)
    );
  }, [portfolio]);

  const projectCategories = useMemo(() => {
    if (!portfolio) return ["All"];
    return ["All", ...new Set(portfolio.projects.items.map((p) => p.category))];
  }, [portfolio]);

  const visibleProjects = useMemo(() => {
    if (!portfolio) return [];
    if (projectFilter === "All") return portfolio.projects.items;
    return portfolio.projects.items.filter((p) => p.category === projectFilter);
  }, [portfolio, projectFilter]);

  const handleSelectProfile = (profile) => {
    setActiveProfile(profile);
    setShowGate(false);
    setAutoSpeakTrigger((n) => n + 1);
    try {
      sessionStorage.setItem("portfolio_viewer_profile", profile.id);
    } catch {
      // ignore storage errors
    }
  };

  const scrollRow = (ref, dir) => {
    if (!ref.current) return;
    ref.current.scrollBy({
      left: dir * 360,
      behavior: "smooth"
    });
  };

  const {
    identity,
    hero,
    profile,
    skills,
    projects,
    education,
    certifications,
    contact
  } = portfolio;

  const currentViewer = activeProfile || VIEWER_PROFILES[0];
  const featuredProject = projects.items[0];
  const statColors = ["#FF3B5C", "#FBBF24", "#10B981"];

  return (
    <div ref={rootRef} className="app-shell">
      <div className="colorful-aurora-bg" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      <AnimatePresence>
        {showGate && (
          <ProfileGate name={identity.name} onSelectProfile={handleSelectProfile} />
        )}
      </AnimatePresence>

      {/* Top Streaming Navigation */}
      <header className={`stream-nav ${isScrolled ? "scrolled" : ""}`}>
        <div className="stream-nav-inner">
          <div className="nav-left">
            <a href="#home" className="brand-wordmark" aria-label="Home">
              <span className="brand-badge-pk">{identity.initials}</span>
              <span>{identity.name}</span>
            </a>
            <nav className="nav-menu" aria-label="Primary">
              <a href="#home" className={activeSection === "home" ? "active" : ""}>
                Home
              </a>
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={activeSection === item.href.slice(1) ? "active" : ""}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="nav-right">
            <span className="live-status-pill">
              <span className="live-dot" />
              <span>Open to Hire</span>
            </span>

            <a className="nav-resume-btn" href={hero.resumeUrl} download>
              <TbDownload size={16} />
              <span>Resume</span>
            </a>

            <button
              type="button"
              className="viewer-switch-btn"
              onClick={() => setShowGate(true)}
              title="Switch Viewer Profile"
              style={{ "--viewer-color": currentViewer.color }}
            >
              <TbUsers size={16} />
              <span>{currentViewer.label}</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Billboard with Single Top Full-Body Voice Animation */}
        <section id="home" className="hero-billboard">
          <CinemaStage3D />
          <div className="hero-vignette-left" aria-hidden="true" />
          <div className="hero-vignette-bottom" aria-hidden="true" />

          <div className="container hero-stage-content hero-split-layout">
            <div className="hero-story-column">
              <div
                className="hero-stagger viewer-curated-tag"
                style={{ "--tag-color": currentViewer.color }}
              >
                <TbFlame size={16} />
                <span>{currentViewer.bannerNote}</span>
              </div>

              <div className="hero-stagger hero-series-label">
                <span className="n-badge">P</span>
                <span>INTERACTIVE PORTFOLIO • {identity.location.toUpperCase()}</span>
              </div>

              <h1 className="hero-stagger hero-display-name">{identity.name}</h1>

              <div className="hero-stagger hero-role-typewriter">
                <TypeAnimation
                  sequence={[
                    "I am a Full-Stack Developer",
                    1800,
                    identity.role,
                    1800,
                    "AI & Medical Imaging Builder",
                    1800,
                    "Java • Python • React • Node.js",
                    1800
                  ]}
                  wrapper="span"
                  speed={48}
                  repeat={Infinity}
                />
              </div>

              <div className="hero-stagger hero-meta-strip">
                <span className="match-score">99% Match</span>
                <span className="meta-year">2026</span>
                <span className="meta-box">B.TECH CSE</span>
                <span className="meta-box">8.9 CGPA</span>
                <span className="meta-box">3D + VOICE</span>
              </div>

              <p className="hero-stagger hero-synopsis">{hero.lead}</p>

              <div className="hero-stagger hero-cta-group">
                <button
                  type="button"
                  className="btn-cinema-play"
                  onClick={() => setSelectedProject(featuredProject)}
                >
                  <TbPlayerPlayFilled size={20} />
                  <span>Play Featured Work</span>
                </button>

                <a className="btn-cinema-info" href="#profile">
                  <TbInfoCircle size={20} />
                  <span>Origin Story</span>
                </a>

                <a className="btn-cinema-outline" href={hero.resumeUrl} download>
                  <TbDownload size={18} />
                  <span>{hero.secondaryAction}</span>
                </a>
              </div>

              <div className="hero-stagger hero-telemetry-bar">
                {hero.stats.map((stat, idx) => {
                  const isDynamicLeetcode = stat.dynamic === "leetcode";
                  const resolvedValue = isDynamicLeetcode
                    ? leetcodeCount ?? 50
                    : stat.value;
                  const resolvedSuffix = isDynamicLeetcode ? "+" : stat.suffix;

                  return (
                    <div
                      className="telemetry-stat"
                      key={stat.label}
                      style={{ "--stat-accent": statColors[idx % statColors.length] }}
                    >
                      <div className="telemetry-value">
                        <span className="stat-number" data-target={resolvedValue}>
                          {resolvedValue}
                        </span>
                        <span>{resolvedSuffix}</span>
                      </div>
                      <div className="telemetry-label">{stat.label}</div>
                    </div>
                  );
                })}

                <div
                  className="telemetry-stat"
                  style={{ "--stat-accent": statColors[2] }}
                >
                  <div className="telemetry-value">
                    <span className="stat-number" data-target={projects.items.length}>
                      {projects.items.length}
                    </span>
                  </div>
                  <div className="telemetry-label">Featured Originals</div>
                </div>
              </div>
            </div>

            <div className="hero-stagger hero-portrait-column">
              <HeroPortraitMorph
                name={identity.name}
                photoUrl={hero.visualUrl || identity.profileImage}
                skills={skills}
                projects={projects}
                autoSpeakTrigger={autoSpeakTrigger}
              />
            </div>
          </div>
        </section>

        {/* Row 1: Featured Originals (Projects) */}
        <section id="projects" className="stream-section color-band-sunset cinema-row-reveal">
          <div className="container">
            <div className="row-header">
              <div>
                <span className="row-eyebrow">
                  <TbSparkles size={15} /> {projects.eyebrow}
                </span>
                <h2 className="row-title">{projects.title}</h2>
              </div>

              <div className="genre-filter-bar" role="tablist" aria-label="Filter projects by genre">
                {projectCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={projectFilter === cat}
                    className={`genre-pill ${projectFilter === cat ? "active" : ""}`}
                    onClick={() => setProjectFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="originals-grid">
              {visibleProjects.map((project) => (
                <TiltPosterCard
                  key={project.title}
                  project={project}
                  onInspect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Row 2: Top 4 Tech Stacks Today (3D Numbered Carousel) */}
        <section id="skills" className="stream-section color-band-emerald cinema-row-reveal">
          <div className="container">
            <div className="row-header">
              <div>
                <span className="row-eyebrow">{skills.eyebrow} • TOP 4 TODAY</span>
                <h2 className="row-title">{skills.title}</h2>
              </div>

              <div className="carousel-controls">
                <button
                  type="button"
                  className="paddle-btn"
                  aria-label="Scroll skills left"
                  onClick={() => scrollRow(topRowRef, -1)}
                >
                  <TbChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  className="paddle-btn"
                  aria-label="Scroll skills right"
                  onClick={() => scrollRow(topRowRef, 1)}
                >
                  <TbChevronRight size={22} />
                </button>
              </div>
            </div>

            <div ref={topRowRef} className="top-row-scroller">
              {skills.groups.map((group, idx) => {
                const palette = SKILL_CARD_PALETTES[idx % SKILL_CARD_PALETTES.length];
                return (
                  <motion.div
                    key={group.title}
                    className="top-rank-item card-3d-tilt"
                    whileHover={{ y: -10, rotateX: 4, rotateY: -4 }}
                    transition={{ duration: 0.25 }}
                  >
                    <span className="giant-rank-num" aria-hidden="true">
                      {idx + 1}
                    </span>
                    <div
                      className="top-skill-card"
                      style={{
                        background: palette.gradient,
                        "--skill-accent": palette.accent,
                        "--skill-glow": palette.glow
                      }}
                    >
                      <div className="skill-card-top">
                        <span className="skill-tagline">{palette.tagline}</span>
                        <h3>{group.title}</h3>
                      </div>
                      <div className="skill-pill-wrap">
                        {group.items.map((item) => (
                          <span className="skill-chip" key={item}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Row 3: Origin Story (Engineering Visual — No Duplicate Photo) */}
        <section id="profile" className="stream-section color-band-berry cinema-row-reveal">
          <div className="container">
            <div className="story-feature-box">
              <div className="story-feature-left">
                <span className="row-eyebrow">{profile.eyebrow} • DIRECTOR&apos;S CUT</span>
                <h2 className="story-headline">{profile.title}</h2>
                {profile.paragraphs.map((para, i) => (
                  <p className="story-paragraph" key={i}>
                    {para}
                  </p>
                ))}
                <div className="story-footer-badges">
                  <span className="story-badge crimson">{identity.availability}</span>
                  <span className="story-badge gold">{identity.location}</span>
                </div>
              </div>

              <motion.div
                className="story-feature-visual"
                whileHover={{ rotateY: -6, rotateX: 4, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="/assets/portfolio-visual.svg"
                  alt="Architecture, full-stack, and AI engineering visual summary"
                  className="story-artwork-img"
                />
                <div className="story-visual-caption">
                  <span className="caption-dot" />
                  <span>FULL-STACK &amp; AI ENGINEERING ARCHITECTURE</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Education Seasons */}
        <section id="education" className="stream-section color-band-gold cinema-row-reveal">
          <div className="container">
            <div className="row-header">
              <div>
                <span className="row-eyebrow">{education.eyebrow} • SEASONS 1 – 3</span>
                <h2 className="row-title">{education.title}</h2>
              </div>
            </div>

            <div className="seasons-grid">
              {education.items.map((item, idx) => {
                const theme = SEASON_THEMES[idx % SEASON_THEMES.length];
                return (
                  <motion.article
                    key={item.school}
                    className="season-card card-3d-tilt"
                    whileHover={{ y: -8, rotateX: 4, rotateY: 4 }}
                    style={{ "--season-color": theme.color }}
                  >
                    <div className="season-top-bar">
                      <span className="season-label">{theme.season}</span>
                      <span className="season-date">{item.date}</span>
                    </div>

                    <div className="season-badge-line">
                      <span className="season-status">{item.status || theme.badge}</span>
                      <span className="season-result">{item.result}</span>
                    </div>

                    <h3 className="season-school">{item.school}</h3>
                    <p className="season-degree">{item.detail}</p>
                    <p className="season-synopsis">{theme.synopsis}</p>

                    <div className="season-progress-track">
                      <div className="season-progress-fill" />
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Row 4: Critically Acclaimed Certifications */}
        <section id="certifications" className="stream-section color-band-sunset cinema-row-reveal">
          <div className="container">
            <div className="row-header">
              <div>
                <span className="row-eyebrow">
                  <TbAward size={16} /> {certifications.eyebrow}
                </span>
                <h2 className="row-title">{certifications.title}</h2>
              </div>

              <div className="carousel-controls">
                <button
                  type="button"
                  className="paddle-btn"
                  aria-label="Scroll certifications left"
                  onClick={() => scrollRow(certRowRef, -1)}
                >
                  <TbChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  className="paddle-btn"
                  aria-label="Scroll certifications right"
                  onClick={() => scrollRow(certRowRef, 1)}
                >
                  <TbChevronRight size={22} />
                </button>
              </div>
            </div>

            <div ref={certRowRef} className="cert-carousel">
              {certifications.items.map((cert, idx) => {
                const color = CERT_BADGE_COLORS[idx % CERT_BADGE_COLORS.length];
                const body = (
                  <>
                    <div className="cert-ribbon" />
                    <div className="cert-top-meta">
                      <span className="cert-year-tag">{cert.year}</span>
                      <TbAward size={22} style={{ color }} />
                    </div>
                    <h3 className="cert-name">{cert.title}</h3>
                    <div className="cert-action-hint">
                      {cert.href ? (
                        <>
                          <span>Verify Credential</span>
                          <TbExternalLink size={15} />
                        </>
                      ) : (
                        <span>Verified Milestone</span>
                      )}
                    </div>
                  </>
                );

                return cert.href ? (
                  <motion.a
                    key={cert.title}
                    href={cert.href}
                    target="_blank"
                    rel="noreferrer"
                    className="award-card clickable card-3d-tilt"
                    style={{ "--award-color": color }}
                    whileHover={{ y: -8, rotateX: 5, rotateY: -4, scale: 1.02 }}
                  >
                    {body}
                  </motion.a>
                ) : (
                  <motion.div
                    key={cert.title}
                    className="award-card card-3d-tilt"
                    style={{ "--award-color": color }}
                    whileHover={{ y: -8, rotateX: 5, rotateY: -4 }}
                  >
                    {body}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Row 5: Studio Credits & Contact */}
        <section id="contact" className="stream-section color-band-berry cinema-row-reveal">
          <div className="container">
            <div className="credits-stage">
              <div className="credits-header">
                <span className="row-eyebrow">{contact.eyebrow} • END CREDITS</span>
                <h2 className="credits-title">{contact.title}</h2>
                <p className="credits-sub">
                  {identity.availability} • {identity.location}
                </p>
              </div>

              <div className="credits-links-grid">
                {contact.links.map((link, idx) => {
                  const palette = ["#FF3B5C", "#FBBF24", "#10B981", "#FF6B35", "#E879F9"];
                  const accent = palette[idx % palette.length];
                  const isExternal = link.href.startsWith("http");
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer" : undefined}
                      className="credit-link-card"
                      style={{ "--credit-accent": accent }}
                      whileHover={{ y: -6, scale: 1.02 }}
                    >
                      <span className="credit-icon-box">{getContactIcon(link.href)}</span>
                      <span className="credit-label">{link.label}</span>
                      <TbExternalLink size={16} className="credit-arrow" />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="cinema-footer">
        <div className="container footer-inner">
          <span className="brand-wordmark">
            <span className="brand-badge-pk">{identity.initials}</span>
            <span>{identity.name}</span>
          </span>
          <p>
            &copy; {new Date().getFullYear()} {identity.name}. {portfolio.footerText}
          </p>
        </div>
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
