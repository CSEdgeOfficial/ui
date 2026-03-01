export const templates = [
    // ── Resume ────────────────────────────────────────────────────────
    { slug: "resume-classic", title: "Classic Resume", category: "resume", vertical: "resume", style: "minimal", description: "Single-page classic resume layout. ATS-safe with crisp typographic sections." },
    { slug: "resume-modern", title: "Modern Resume", category: "resume", vertical: "resume", style: "modern", description: "Two-column modern resume with skill bars and accent timeline." },
    { slug: "resume-creative", title: "Creative Resume", category: "resume", vertical: "resume", style: "creative", description: "Bold design-forward resume for UI/UX designers and creative directors." },

    // ── Portfolio (20 templates) ─────────────────────────────────────────────
    { slug: "minimal", title: "Minimal", category: "portfolio", vertical: "portfolio", style: "minimal", description: "Clean, timeless minimal layout. Zero-noise hierarchy for broad professional use." },
    { slug: "modern", title: "Modern", category: "portfolio", vertical: "portfolio", style: "modern", description: "Balanced modern template with broad professional appeal and smart grid spacing." },
    { slug: "resume", title: "Resume", category: "portfolio", vertical: "portfolio", style: "minimal", description: "Resume-forward single-page layout optimised for ATS and hiring visibility." },
    { slug: "executive", title: "Executive", category: "portfolio", vertical: "portfolio", style: "minimal", description: "Authority-focused executive profile for leadership and consulting roles." },
    { slug: "architect-pro", title: "Architect Pro", category: "portfolio", vertical: "portfolio", style: "modern", description: "Structured premium layout for architecture, strategy, and leadership profiles." },
    { slug: "bento", title: "Bento Grid", category: "portfolio", vertical: "portfolio", style: "modern", description: "Bento-style grid layout optimised for product and engineering showcases." },
    { slug: "tech-narrative", title: "Tech Narrative", category: "portfolio", vertical: "portfolio", style: "modern", description: "Narrative-driven engineering portfolio for developer storytelling." },
    { slug: "vibrant-minimal", title: "Vibrant Minimal", category: "portfolio", vertical: "portfolio", style: "modern", description: "Minimal layout with lively accent palette and clean visual hierarchy." },
    { slug: "nordic-minimal", title: "Nordic Minimal", category: "portfolio", vertical: "portfolio", style: "minimal", description: "Calm Scandinavian-inspired template with whisper-level typographic elegance." },
    { slug: "industrial-mono", title: "Industrial Mono", category: "portfolio", vertical: "portfolio", style: "minimal", description: "Industrial monochrome style built for technical and engineering portfolios." },
    { slug: "creative-studio", title: "Creative Studio", category: "portfolio", vertical: "portfolio", style: "modern", description: "Agency-inspired studio look with portfolio-first visual hierarchy." },
    { slug: "creative-spark", title: "Creative Spark", category: "portfolio", vertical: "portfolio", style: "bold", description: "Energetic template with strong visual storytelling and bold typography." },
    { slug: "abstract-aura", title: "Abstract Aura", category: "portfolio", vertical: "portfolio", style: "creative", description: "Fluid abstract visuals for a modern creative personal identity." },
    { slug: "glassmorphism", title: "Glassmorphism", category: "portfolio", vertical: "portfolio", style: "modern", description: "Soft frosted-glass UI aesthetic for polished dark portfolio experiences." },
    { slug: "sketchbook", title: "Sketchbook", category: "portfolio", vertical: "portfolio", style: "creative", description: "Sketch-like visual treatment for expressive design portfolios." },
    { slug: "midnight-luxury", title: "Midnight Luxury", category: "portfolio", vertical: "portfolio", style: "bold", description: "High-contrast premium dark palette for luxury personal branding." },
    { slug: "holographic-glitch", title: "Holographic Glitch", category: "portfolio", vertical: "portfolio", style: "bold", description: "Futuristic cyber-style layout for standout developer branding." },
    { slug: "retro-cyberpunk", title: "Retro Cyberpunk", category: "portfolio", vertical: "portfolio", style: "bold", description: "Retro neon aesthetic with high-energy cyberpunk visual language." },
    { slug: "neo-brutalism", title: "Neo Brutalism", category: "portfolio", vertical: "portfolio", style: "bold", description: "Sharp, punchy border-heavy visual language for distinct brand identity." },
    { slug: "terminal", title: "Terminal", category: "portfolio", vertical: "portfolio", style: "minimal", description: "CLI-inspired monochrome interface for developer-first personal sites." }
];

// Vertical metadata for the templates page
export const verticals = [
    { id: "resume", label: "Resume", icon: '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>', description: "ATS-optimised single-page resume templates for career-focused profiles." },
    { id: "portfolio", label: "Portfolio", icon: '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>', description: "20 stunning portfolio templates for developers, designers, and creatives." }
];
