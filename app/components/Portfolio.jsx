"use client";

import { useState, useEffect, useRef } from "react";

// ── tiny helpers ──────────────────────────────────────────────────────────────
const cn = (...cls) => cls.filter(Boolean).join(" ");

// ── useInView hook ─────────────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ── typing animation ───────────────────────────────────────────────────────────
function TypingText({ words }) {
  const [wi, setWi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  const [display, setDisplay] = useState("");

  useEffect(() => {
    const word = words[wi];
    let timeout;
    if (!del) {
      if (ci < word.length) {
        timeout = setTimeout(() => {
          setDisplay(word.slice(0, ci + 1));
          setCi((c) => c + 1);
        }, 80);
      } else {
        timeout = setTimeout(() => setDel(true), 1800);
      }
    } else {
      if (ci > 0) {
        timeout = setTimeout(() => {
          setDisplay(word.slice(0, ci - 1));
          setCi((c) => c - 1);
        }, 45);
      } else {
        setDel(false);
        setWi((w) => (w + 1) % words.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [ci, del, wi, words]);

  return (
    <span className="typing-text">
      {display}
      <span className="cursor">|</span>
    </span>
  );
}

// ── FadeUp wrapper ─────────────────────────────────────────────────────────────
function FadeUp({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={cn("fade-up", inView && "visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ── data ───────────────────────────────────────────────────────────────────────
const skills = [
  { name: "React", icon: "⚛", level: 92, color: "#61DAFB" },
  { name: "Next.js", icon: "▲", level: 88, color: "#ffffff" },
  { name: "TypeScript", icon: "TS", level: 82, color: "#3178C6" },
  { name: "JavaScript", icon: "JS", level: 94, color: "#F7DF1E" },
  { name: "Tailwind CSS", icon: "🌊", level: 90, color: "#38BDF8" },
  { name: "Redux / RTK", icon: "⚡", level: 80, color: "#764ABC" },
  { name: "Git", icon: "◎", level: 85, color: "#F05032" },
];

const projects = [
  {
    title: "Chat Application",
    desc: "Real-time messaging app with WebSocket support, room-based chat, and a clean modern UI with emoji reactions.",
    tech: ["React", "Socket.io", "Node.js", "MongoDB"],
    color: "#6366f1",
    icon: "💬",
    demo: "#",
    github: "#",
  },
  {
    title: "TrialPartners Dashboard",
    desc: "Clinical-trial management dashboard with complex data visualizations, role-based access, and RTK Query-powered data fetching.",
    tech: ["Next.js", "RTK Query", "Recharts", "TypeScript"],
    color: "#8b5cf6",
    icon: "📊",
    demo: "#",
    github: "#",
  },
  {
    title: "Document Viewer + Chat",
    desc: "AI-powered document viewer that lets users upload PDFs and chat with their content using an embedded LLM.",
    tech: ["React", "PDF.js", "OpenAI API", "Tailwind"],
    color: "#06b6d4",
    icon: "📄",
    demo: "#",
    github: "#",
  },
  {
    title: "Papercup Ecommerce UI",
    desc: "Pixel-perfect e-commerce storefront with animated product cards, cart flow, and a seamless checkout experience.",
    tech: ["Next.js", "Framer Motion", "Stripe", "Zustand"],
    color: "#f59e0b",
    icon: "🛍",
    demo: "#",
    github: "#",
  },
];

const timeline = [
  {
    year: "2024–Present",
    role: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    desc: "Leading frontend architecture for a SaaS platform. Migrated legacy React app to Next.js 14 App Router, cutting LCP by 40%.",
  },
  {
    year: "2022–2024",
    role: "Frontend Developer",
    company: "StartupXYZ",
    desc: "Built RTK Query data layer, custom component library, and responsive dashboards serving 50k+ monthly users.",
  },
  {
    year: "2022",
    role: "Junior Frontend Dev",
    company: "FreelanceStudio",
    desc: "Delivered 10+ client websites using React and Tailwind. Honed eye for design-to-code fidelity.",
  },
];

// ── icons (inline SVG / emoji to keep zero-dep) ──────────────────────────────
const IconGithub = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02.01 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);
const IconLinkedin = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.37 4.26 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0z" />
  </svg>
);

// ── main app ───────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleForm = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormState({ name: "", email: "", message: "" });
  };

  const navLinks = ["About", "Skills", "Projects", "Experience", "Contact"];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #050507; color: #e8e8f0; font-family: 'DM Sans', sans-serif; overflow-x: hidden; }

        /* gradient orbs */
        .orb {
          position: fixed; border-radius: 50%; filter: blur(120px);
          pointer-events: none; z-index: 0; animation: drift 20s ease-in-out infinite alternate;
        }
        .orb1 { width: 500px; height: 500px; background: rgba(99,102,241,0.12); top: -100px; left: -100px; animation-duration: 22s; }
        .orb2 { width: 400px; height: 400px; background: rgba(139,92,246,0.10); bottom: 0; right: -100px; animation-duration: 18s; }
        .orb3 { width: 300px; height: 300px; background: rgba(6,182,212,0.07); top: 40%; left: 40%; animation-duration: 25s; }

        @keyframes drift {
          0%   { transform: translate(0, 0) scale(1); }
          50%  { transform: translate(40px, -30px) scale(1.1); }
          100% { transform: translate(-20px, 50px) scale(0.95); }
        }

        /* noise overlay */
        body::before {
          content: ''; position: fixed; inset: 0; z-index: 1; pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
          opacity: 0.4;
        }

        /* all content above orbs */
        nav, section, footer { position: relative; z-index: 2; }

        /* nav */
        nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 clamp(20px, 5vw, 80px);
          height: 68px;
          transition: background 0.4s, backdrop-filter 0.4s, border-bottom 0.4s;
        }
        nav.scrolled {
          background: rgba(5,5,7,0.7);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .logo {
          font-family: 'Syne', sans-serif; font-weight: 800; font-size: 22px;
          background: linear-gradient(135deg, #fff 40%, #818cf8);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          cursor: pointer; letter-spacing: -0.5px;
        }
        .nav-links { display: flex; gap: 36px; list-style: none; }
        .nav-links a {
          font-size: 14px; font-weight: 500; letter-spacing: 0.3px;
          color: rgba(232,232,240,0.65); text-decoration: none;
          transition: color 0.2s; cursor: pointer;
        }
        .nav-links a:hover { color: #fff; }
        .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; padding: 4px; }
        .hamburger span { width: 24px; height: 2px; background: #e8e8f0; border-radius: 2px; transition: 0.3s; }

        /* mobile menu */
        .mobile-menu {
          display: none; position: fixed; top: 68px; left: 0; right: 0;
          background: rgba(5,5,7,0.95); backdrop-filter: blur(30px);
          padding: 24px 24px 32px; flex-direction: column; gap: 20px;
          border-bottom: 1px solid rgba(255,255,255,0.06); z-index: 99;
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu a { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; color: #e8e8f0; cursor: pointer; text-decoration: none; }

        /* sections */
        section { padding: clamp(80px, 12vw, 140px) clamp(20px, 8vw, 120px); max-width: 1280px; margin: 0 auto; }

        /* hero */
        #hero {
          min-height: 100vh; display: flex; align-items: center;
          padding-top: 100px; gap: clamp(40px, 6vw, 80px);
          flex-wrap: wrap;
        }
        .hero-text { flex: 1 1 340px; }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(99,102,241,0.12); border: 1px solid rgba(99,102,241,0.25);
          padding: 6px 16px; border-radius: 100px; font-size: 13px; color: #a5b4fc;
          margin-bottom: 24px; font-weight: 500;
        }
        .hero-badge::before { content: ''; width: 7px; height: 7px; background: #818cf8; border-radius: 50%; animation: blink 1.4s ease-in-out infinite; }
        @keyframes blink { 0%,100% { opacity:1; } 50% { opacity:0.3; } }

        h1.hero-name {
          font-family: 'Syne', sans-serif; font-size: clamp(42px, 7vw, 84px);
          font-weight: 800; line-height: 1.05; letter-spacing: -2px;
          margin-bottom: 16px;
        }
        h1.hero-name span { display: block; }
        .gradient-text {
          background: linear-gradient(135deg, #6366f1 0%, #a78bfa 50%, #38bdf8 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        .typing-wrapper { font-family: 'Syne', sans-serif; font-size: clamp(20px, 3vw, 30px); font-weight: 700; color: rgba(232,232,240,0.7); margin-bottom: 28px; min-height: 40px; }
        .typing-text { color: #a5b4fc; }
        .cursor { animation: blink 0.75s step-end infinite; color: #818cf8; }
        .hero-desc { font-size: 16px; line-height: 1.75; color: rgba(232,232,240,0.55); max-width: 480px; margin-bottom: 40px; font-weight: 300; }
        .btn-group { display: flex; gap: 14px; flex-wrap: wrap; }

        /* buttons */
        .btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 13px 28px; border-radius: 10px; font-size: 14px; font-weight: 600;
          font-family: 'DM Sans', sans-serif; cursor: pointer; text-decoration: none;
          transition: all 0.25s; letter-spacing: 0.2px; border: none;
        }
        .btn-primary {
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: #fff;
          box-shadow: 0 0 30px rgba(99,102,241,0.35);
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 0 50px rgba(99,102,241,0.55); }
        .btn-outline {
          background: transparent; color: #e8e8f0;
          border: 1px solid rgba(255,255,255,0.15);
          backdrop-filter: blur(10px);
        }
        .btn-outline:hover { background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.3); transform: translateY(-2px); }

        /* hero image */
        .hero-image-wrap {
          flex: 0 0 auto; display: flex; justify-content: center; align-items: center;
        }
        .avatar-ring {
          width: clamp(220px, 28vw, 340px); height: clamp(220px, 28vw, 340px);
          border-radius: 50%; padding: 3px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6, #38bdf8);
          animation: float 4s ease-in-out infinite;
          box-shadow: 0 0 80px rgba(99,102,241,0.3), 0 0 160px rgba(99,102,241,0.1);
        }
        .avatar-inner {
          width: 100%; height: 100%; border-radius: 50%;
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
          display: flex; align-items: center; justify-content: center;
          font-size: clamp(80px, 12vw, 130px); border: 3px solid #050507;
          overflow: hidden;
        }
        @keyframes float {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-18px); }
        }

        /* section label */
        .section-label {
          font-size: 12px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase;
          color: #818cf8; margin-bottom: 12px;
        }
        h2.section-title {
          font-family: 'Syne', sans-serif; font-size: clamp(32px, 5vw, 52px);
          font-weight: 800; letter-spacing: -1.5px; color: #fff; margin-bottom: 20px;
        }
        .section-subtitle {
          font-size: 16px; color: rgba(232,232,240,0.5); line-height: 1.7;
          max-width: 560px; margin-bottom: 60px; font-weight: 300;
        }

        /* about */
        .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: start; }
        .about-stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 32px; }
        .stat-card {
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
          border-radius: 14px; padding: 20px 22px;
          transition: border-color 0.3s, background 0.3s;
        }
        .stat-card:hover { background: rgba(255,255,255,0.05); border-color: rgba(99,102,241,0.3); }
        .stat-num { font-family: 'Syne', sans-serif; font-size: 32px; font-weight: 800; color: #fff; margin-bottom: 4px; }
        .stat-label { font-size: 13px; color: rgba(232,232,240,0.5); }
        .tech-chips { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 20px; }
        .chip {
          background: rgba(99,102,241,0.1); border: 1px solid rgba(99,102,241,0.2);
          color: #a5b4fc; font-size: 13px; font-weight: 500; padding: 6px 14px;
          border-radius: 100px;
        }

        /* skills */
        .skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 18px; }
        .skill-card {
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
          border-radius: 18px; padding: 28px 20px; text-align: center;
          transition: transform 0.3s, border-color 0.3s, background 0.3s, box-shadow 0.3s;
          cursor: default;
        }
        .skill-card:hover { transform: translateY(-6px); background: rgba(255,255,255,0.06); }
        .skill-icon { font-size: 32px; margin-bottom: 14px; display: block; }
        .skill-name { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700; color: #fff; margin-bottom: 14px; }
        .skill-bar-bg { height: 4px; background: rgba(255,255,255,0.08); border-radius: 2px; overflow: hidden; }
        .skill-bar-fill { height: 100%; border-radius: 2px; transition: width 1.2s cubic-bezier(0.4,0,0.2,1); }
        .skill-pct { font-size: 12px; color: rgba(232,232,240,0.45); margin-top: 8px; }

        /* projects */
        .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 22px; }
        .project-card {
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px; overflow: hidden;
          transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
        }
        .project-card:hover { transform: translateY(-8px); border-color: rgba(99,102,241,0.4); }
        .project-thumb {
          height: 170px; display: flex; align-items: center; justify-content: center;
          font-size: 64px; position: relative; overflow: hidden;
        }
        .project-thumb::after {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(180deg, transparent 50%, rgba(5,5,7,0.8) 100%);
        }
        .project-body { padding: 22px 22px 20px; }
        .project-title { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; color: #fff; margin-bottom: 10px; }
        .project-desc { font-size: 14px; line-height: 1.65; color: rgba(232,232,240,0.55); margin-bottom: 18px; }
        .tech-tags { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 20px; }
        .tech-tag { font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 100px; background: rgba(255,255,255,0.06); color: rgba(232,232,240,0.7); letter-spacing: 0.3px; }
        .project-links { display: flex; gap: 10px; }
        .project-link {
          flex: 1; text-align: center; padding: 10px; border-radius: 10px;
          font-size: 13px; font-weight: 600; text-decoration: none; transition: 0.25s; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 6px;
        }
        .link-demo { background: rgba(99,102,241,0.15); color: #a5b4fc; border: 1px solid rgba(99,102,241,0.25); }
        .link-demo:hover { background: rgba(99,102,241,0.3); }
        .link-gh { background: rgba(255,255,255,0.05); color: rgba(232,232,240,0.7); border: 1px solid rgba(255,255,255,0.1); }
        .link-gh:hover { background: rgba(255,255,255,0.1); }

        /* timeline */
        .timeline { position: relative; padding-left: 36px; }
        .timeline::before {
          content: ''; position: absolute; left: 7px; top: 8px; bottom: 8px;
          width: 2px; background: linear-gradient(180deg, #6366f1, #8b5cf6, rgba(139,92,246,0.1));
          border-radius: 1px;
        }
        .tl-item { position: relative; margin-bottom: 48px; }
        .tl-dot {
          position: absolute; left: -36px; top: 4px;
          width: 16px; height: 16px; border-radius: 50%;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          box-shadow: 0 0 20px rgba(99,102,241,0.6);
          border: 3px solid #050507;
        }
        .tl-year { font-size: 12px; font-weight: 600; color: #818cf8; letter-spacing: 1px; margin-bottom: 6px; }
        .tl-role { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; color: #fff; margin-bottom: 4px; }
        .tl-company { font-size: 14px; color: rgba(232,232,240,0.5); margin-bottom: 12px; }
        .tl-desc { font-size: 14px; line-height: 1.7; color: rgba(232,232,240,0.55); max-width: 520px; }

        /* contact */
        .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: start; }
        .contact-form { display: flex; flex-direction: column; gap: 16px; }
        .form-field { display: flex; flex-direction: column; gap: 8px; }
        .form-label { font-size: 13px; font-weight: 500; color: rgba(232,232,240,0.6); }
        .form-input {
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px; padding: 14px 16px; color: #e8e8f0;
          font-size: 15px; font-family: 'DM Sans', sans-serif;
          transition: border-color 0.25s, background 0.25s; outline: none;
        }
        .form-input:focus { border-color: rgba(99,102,241,0.5); background: rgba(99,102,241,0.06); }
        .form-input::placeholder { color: rgba(232,232,240,0.25); }
        textarea.form-input { resize: vertical; min-height: 130px; }
        .success-msg { background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.3); color: #6ee7b7; padding: 14px 18px; border-radius: 12px; font-size: 14px; text-align: center; }
        .contact-info { display: flex; flex-direction: column; gap: 12px; margin-top: 32px; }
        .contact-info-item { display: flex; align-items: center; gap: 14px; }
        .contact-icon-wrap {
          width: 44px; height: 44px; border-radius: 12px;
          background: rgba(99,102,241,0.1); border: 1px solid rgba(99,102,241,0.2);
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
          color: #818cf8; transition: 0.25s;
        }
        .contact-icon-wrap:hover { background: rgba(99,102,241,0.2); transform: scale(1.1); }
        .social-links { display: flex; gap: 12px; margin-top: 32px; }
        .social-link {
          width: 48px; height: 48px; border-radius: 14px;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.09);
          display: flex; align-items: center; justify-content: center;
          color: rgba(232,232,240,0.6); text-decoration: none; transition: 0.25s;
        }
        .social-link:hover { background: rgba(99,102,241,0.15); color: #a5b4fc; border-color: rgba(99,102,241,0.3); transform: translateY(-3px); }

        /* footer */
        footer {
          position: relative; z-index: 2; text-align: center;
          padding: 40px 20px; border-top: 1px solid rgba(255,255,255,0.05);
          font-size: 13px; color: rgba(232,232,240,0.3);
        }

        /* fade-up animation */
        .fade-up { opacity: 0; transform: translateY(30px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .fade-up.visible { opacity: 1; transform: translateY(0); }

        /* responsive */
        @media (max-width: 768px) {
          .nav-links { display: none; }
          .hamburger { display: flex; }
          .about-grid, .contact-grid { grid-template-columns: 1fr; gap: 40px; }
          #hero { flex-direction: column-reverse; text-align: center; align-items: center; }
          .hero-desc { margin: 0 auto 40px; }
          .btn-group { justify-content: center; }
          .hero-image-wrap { margin-bottom: 20px; }
        }
        @media (max-width: 480px) {
          .skills-grid { grid-template-columns: repeat(2, 1fr); }
          .projects-grid { grid-template-columns: 1fr; }
          .about-stat-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>

      {/* orbs */}
      <div className="orb orb1" />
      <div className="orb orb2" />
      <div className="orb orb3" />

      {/* NAV */}
      <nav className={scrolled ? "scrolled" : ""}>
        <div className="logo" onClick={() => scrollTo("hero")}>
          B.
        </div>
        <ul className="nav-links">
          {navLinks.map((n) => (
            <li key={n}>
              <a onClick={() => scrollTo(n.toLowerCase())}>{n}</a>
            </li>
          ))}
        </ul>
        <div className="hamburger" onClick={() => setMenuOpen((o) => !o)}>
          <span />
          <span />
          <span />
        </div>
      </nav>
      <div className={cn("mobile-menu", menuOpen && "open")}>
        {navLinks.map((n) => (
          <a key={n} onClick={() => scrollTo(n.toLowerCase())}>
            {n}
          </a>
        ))}
      </div>

      {/* HERO */}
      <section id="hero" style={{ maxWidth: "1280px" }}>
        <div className="hero-text">
          <div className="hero-badge">✦ Available for Work</div>
          <h1 className="hero-name">
            <span>
              Hi, I'm <span className="gradient-text">Brij</span>
            </span>
            <span style={{ color: "rgba(232,232,240,0.85)" }}>
              Frontend Dev.
            </span>
          </h1>
          <div className="typing-wrapper">
            <TypingText
              words={[
                "React Developer",
                "Next.js Developer",
                "UI Engineer",
                "Web Craftsman",
              ]}
            />
          </div>
          <p className="hero-desc">
            I build fast, beautiful, and accessible web experiences. 2.5+ years
            of turning complex problems into elegant, pixel-perfect interfaces.
          </p>
          <div className="btn-group">
            <a className="btn btn-primary" onClick={() => scrollTo("projects")}>
              View Projects →
            </a>
            <a className="btn btn-outline" href="#">
              ⬇ Download Resume
            </a>
          </div>
        </div>
        <div className="hero-image-wrap">
          <div className="avatar-ring">
            <div className="avatar-inner">👨‍💻</div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <FadeUp>
          <div className="section-label">// about me</div>
          <h2 className="section-title">
            Crafting Digital
            <br />
            Experiences
          </h2>
        </FadeUp>
        <div className="about-grid">
          <div>
            <FadeUp delay={100}>
              <p
                style={{
                  color: "rgba(232,232,240,0.6)",
                  lineHeight: 1.85,
                  marginBottom: 20,
                  fontSize: 15,
                }}
              >
                I'm a passionate Frontend Developer with{" "}
                <strong style={{ color: "#a5b4fc" }}>
                  2.5 years of experience
                </strong>{" "}
                building production-grade web applications. I thrive at the
                intersection of design and engineering — where beautiful meets
                functional.
              </p>
              <p
                style={{
                  color: "rgba(232,232,240,0.5)",
                  lineHeight: 1.85,
                  fontSize: 15,
                }}
              >
                From real-time chat apps to clinical trial dashboards, I've
                shipped features that users love — writing clean, maintainable
                code with a focus on performance and accessibility.
              </p>
              <div className="tech-chips" style={{ marginTop: 24 }}>
                {[
                  "React",
                  "Next.js",
                  "TypeScript",
                  "RTK Query",
                  "Tailwind",
                  "Framer Motion",
                ].map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </FadeUp>
          </div>
          <FadeUp delay={200}>
            <div className="about-stat-grid">
              {[
                { num: "2.5+", label: "Years Experience" },
                { num: "15+", label: "Projects Delivered" },
                { num: "50k+", label: "Users Served" },
                { num: "3", label: "Companies" },
              ].map((s) => (
                <div className="stat-card" key={s.label}>
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <FadeUp>
          <div className="section-label">// skills</div>
          <h2 className="section-title">My Toolkit</h2>
          <p className="section-subtitle">
            Technologies I use daily to build world-class web experiences.
          </p>
        </FadeUp>
        <div className="skills-grid">
          {skills.map((s, i) => {
            const [ref, inView] = useInView();
            return (
              <FadeUp key={s.name} delay={i * 60}>
                <div
                  className="skill-card"
                  ref={ref}
                  style={{
                    "--accent": s.color,
                    boxShadow: inView ? `0 0 0 0 ${s.color}` : "none",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.boxShadow = `0 8px 40px ${s.color}22, 0 0 0 1px ${s.color}33`)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.boxShadow = "none")
                  }
                >
                  <span className="skill-icon">{s.icon}</span>
                  <div className="skill-name">{s.name}</div>
                  <div className="skill-bar-bg">
                    <div
                      className="skill-bar-fill"
                      style={{
                        width: inView ? `${s.level}%` : "0%",
                        background: `linear-gradient(90deg, ${s.color}88, ${s.color})`,
                      }}
                    />
                  </div>
                  <div className="skill-pct">{s.level}%</div>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <FadeUp>
          <div className="section-label">// projects</div>
          <h2 className="section-title">Featured Work</h2>
          <p className="section-subtitle">
            A selection of projects I've built, shipped, and am proud of.
          </p>
        </FadeUp>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <FadeUp key={p.title} delay={i * 80}>
              <div className="project-card">
                <div
                  className="project-thumb"
                  style={{
                    background: `radial-gradient(ellipse at 60% 40%, ${p.color}33 0%, ${p.color}08 70%)`,
                  }}
                >
                  <span style={{ position: "relative", zIndex: 1 }}>
                    {p.icon}
                  </span>
                </div>
                <div className="project-body">
                  <div className="project-title">{p.title}</div>
                  <div className="project-desc">{p.desc}</div>
                  <div className="tech-tags">
                    {p.tech.map((t) => (
                      <span className="tech-tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a className="project-link link-demo" href={p.demo}>
                      ↗ Live Demo
                    </a>
                    <a className="project-link link-gh" href={p.github}>
                      <IconGithub /> GitHub
                    </a>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <FadeUp>
          <div className="section-label">// experience</div>
          <h2 className="section-title">My Journey</h2>
          <p className="section-subtitle">
            Where I've worked and what I've built along the way.
          </p>
        </FadeUp>
        <div className="timeline">
          {timeline.map((t, i) => (
            <FadeUp key={t.year} delay={i * 100}>
              <div className="tl-item">
                <div className="tl-dot" />
                <div className="tl-year">{t.year}</div>
                <div className="tl-role">{t.role}</div>
                <div className="tl-company">@ {t.company}</div>
                <div className="tl-desc">{t.desc}</div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <FadeUp>
          <div className="section-label">// contact</div>
          <h2 className="section-title">
            Let's Build
            <br />
            Together
          </h2>
        </FadeUp>
        <div className="contact-grid">
          <FadeUp delay={100}>
            <p
              style={{
                color: "rgba(232,232,240,0.55)",
                lineHeight: 1.8,
                fontSize: 15,
                marginBottom: 8,
              }}
            >
              Have an exciting project? I'd love to hear about it. Drop me a
              message and I'll get back to you within 24 hours.
            </p>
            <div className="contact-info">
              {[
                { icon: "✉", label: "brij@example.com" },
                { icon: "📍", label: "India (Remote-friendly)" },
                { icon: "🕐", label: "IST (UTC +5:30)" },
              ].map((c) => (
                <div className="contact-info-item" key={c.label}>
                  <div className="contact-icon-wrap">{c.icon}</div>
                  <span
                    style={{ fontSize: 14, color: "rgba(232,232,240,0.6)" }}
                  >
                    {c.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="social-links">
              <a className="social-link" href="#" title="GitHub">
                <IconGithub />
              </a>
              <a className="social-link" href="#" title="LinkedIn">
                <IconLinkedin />
              </a>
              <a
                className="social-link"
                href="mailto:brij@example.com"
                title="Email"
              >
                ✉
              </a>
            </div>
          </FadeUp>
          <FadeUp delay={200}>
            {sent ? (
              <div className="success-msg">
                ✓ Message sent! I'll get back to you soon.
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleForm}>
                {[
                  {
                    id: "name",
                    label: "Your Name",
                    type: "text",
                    placeholder: "Brij Sharma",
                  },
                  {
                    id: "email",
                    label: "Email Address",
                    type: "email",
                    placeholder: "brij@example.com",
                  },
                ].map((f) => (
                  <div className="form-field" key={f.id}>
                    <label className="form-label" htmlFor={f.id}>
                      {f.label}
                    </label>
                    <input
                      id={f.id}
                      type={f.type}
                      className="form-input"
                      placeholder={f.placeholder}
                      required
                      value={formState[f.id]}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, [f.id]: e.target.value }))
                      }
                    />
                  </div>
                ))}
                <div className="form-field">
                  <label className="form-label" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    className="form-input"
                    placeholder="Hi Brij, I'd love to work with you on..."
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    marginTop: 4,
                  }}
                >
                  Send Message ✦
                </button>
              </form>
            )}
          </FadeUp>
        </div>
      </section>

      <footer>
        <p>
          Designed & Built by <strong style={{ color: "#a5b4fc" }}>Brij</strong>{" "}
          — crafted with ♥ and React
        </p>
      </footer>
    </>
  );
}
