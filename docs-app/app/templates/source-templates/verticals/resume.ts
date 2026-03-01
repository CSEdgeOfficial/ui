export function stub(title: string, subtitle: string, accent: string, bg: string, fg: string, body: string, customHead: string = ""): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title} | ${subtitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Outfit:wght@400;500;700;900&display=swap" rel="stylesheet">
  <style>
    :root { --accent: ${accent}; --bg: ${bg}; --fg: ${fg}; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', system-ui, sans-serif; background: var(--bg); color: var(--fg); min-height: 100vh; -webkit-font-smoothing: antialiased; line-height: 1.6;}
    a { color: var(--accent); text-decoration: none; transition: all 0.2s ease; }
    a:hover { opacity: 0.8; }
    h1, h2, h3, h4, h5, h6 { font-family: 'Outfit', 'Inter', sans-serif; letter-spacing: -0.02em; line-height: 1.2; }
    .badge { display: inline-flex; align-items: center; justify-content: center; padding: 0.35rem 0.85rem; border-radius: 9999px; background: color-mix(in srgb, var(--accent) 15%, transparent); color: var(--accent); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent); transition: all 0.3s ease; }
    .badge:hover { background: color-mix(in srgb, var(--accent) 25%, transparent); transform: translateY(-1px); }
    .btn { display: inline-flex; align-items: center; justify-content: center; padding: 0.75rem 1.75rem; border-radius: 12px; background: var(--accent); color: #fff; font-weight: 600; cursor: pointer; border: none; font-size: 0.95rem; text-decoration: none; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); box-shadow: 0 4px 14px 0 color-mix(in srgb, var(--accent) 40%, transparent); }
    .btn:hover { background: color-mix(in srgb, var(--accent) 85%, #000); transform: translateY(-2px) scale(1.02); box-shadow: 0 6px 20px color-mix(in srgb, var(--accent) 60%, transparent); }
    .btn-outline { background: transparent; color: var(--fg); border: 1px solid color-mix(in srgb, var(--fg) 20%, transparent); box-shadow: none; }
    .btn-outline:hover { background: color-mix(in srgb, var(--fg) 5%, transparent); border-color: color-mix(in srgb, var(--fg) 40%, transparent); color: var(--fg); transform: translateY(-2px); box-shadow: 0 4px 12px color-mix(in srgb, var(--fg) 5%, transparent); }
    .card { background: color-mix(in srgb, var(--fg) 2%, transparent); border: 1px solid color-mix(in srgb, var(--fg) 8%, transparent); border-radius: 20px; padding: 2rem; box-shadow: 0 4px 24px -4px color-mix(in srgb, #000 5%, transparent); backdrop-filter: blur(12px); transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
    .card:hover { transform: translateY(-4px); border-color: color-mix(in srgb, var(--accent) 40%, transparent); box-shadow: 0 12px 32px -8px color-mix(in srgb, var(--accent) 20%, transparent); }
    .glass { background: color-mix(in srgb, var(--bg) 80%, transparent); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-bottom: 1px solid color-mix(in srgb, var(--fg) 8%, transparent); }
    ${customHead}
  </style>
</head>
<body>${body}</body>
</html>`;
}

// ── Resume ──────────────────────────────────────────────────────────────────
export const resumeClassicTemplate = () => stub(
  'Classic Resume', 'Clean ATS-safe professional resume', '#2563eb', '#ffffff', '#111827',
  `<div style="max-width:820px;margin:3rem auto;padding:3rem;background:#fff;box-shadow:0 10px 40px -10px rgba(0,0,0,0.08);border-radius:12px;border:1px solid #e5e7eb">
    <header style="border-bottom:2px solid #2563eb;padding-bottom:1.5rem;margin-bottom:2rem;display:flex;justify-content:space-between;align-items:flex-end">
      <div>
        <h1 style="font-size:2.8rem;font-weight:900;letter-spacing:-0.03em;color:#111827;line-height:1">Edith</h1>
        <p style="font-size:1.2rem;color:#4b5563;font-weight:500;margin-top:0.5rem">Senior Software Engineer</p>
      </div>
      <div style="text-align:right;font-size:0.9rem;color:#4b5563;line-height:1.8">
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:0.5rem"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> edith@csedge.co</div>
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:0.5rem"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg> linkedin.com/in/edith</div>
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:0.5rem"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg> San Francisco, CA</div>
      </div>
    </header>
    
    <section style="margin-bottom:2.5rem">
      <h2 style="font-size:1.2rem;text-transform:uppercase;letter-spacing:0.1em;color:#2563eb;font-weight:700;margin-bottom:1.25rem;display:flex;align-items:center;gap:0.75rem">
        Professional Experience <span style="flex:1;height:1px;background:#e5e7eb"></span>
      </h2>
      ${[
    ['Senior Frontend Engineer', 'TechNova AI', '2021 – Present', 'Led frontend architecture for core SaaS products, improving release velocity by 40%. Directed a team of 6 engineers to migrate legacy React codebase to Next.js 14 App Router, decreasing initial load time by 60%.'],
    ['Software Engineer', 'Creative Agency', '2018 – 2021', 'Developed high-performance e-commerce platforms using scalable design patterns. Implemented strict a11y standards resulting in 100% lighthouse scores across 12 major client sites.'],
    ['Junior Web Developer', 'StartUp Inc', '2016 – 2018', 'Collaborated with designers to implement pixel-perfect user interfaces, integrating with backend RESTful APIs and optimizing client-side state management using Redux.']
  ].map(([role, co, time, desc]) => `
      <div style="margin-bottom:2rem">
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:0.25rem">
          <strong style="font-size:1.15rem;color:#111827;font-weight:700">${role}</strong>
          <span style="font-size:0.9rem;color:#6b7280;font-family:monospace;background:#f3f4f6;padding:0.2rem 0.6rem;border-radius:6px;font-weight:600">${time}</span>
        </div>
        <div style="font-size:1rem;color:#2563eb;font-weight:600;margin-bottom:0.75rem">${co}</div>
        <p style="color:#374151;line-height:1.7;font-size:0.95rem">${desc}</p>
      </div>`).join('')}
    </section>

    <section style="margin-bottom:2.5rem">
      <h2 style="font-size:1.2rem;text-transform:uppercase;letter-spacing:0.1em;color:#2563eb;font-weight:700;margin-bottom:1.25rem;display:flex;align-items:center;gap:0.75rem">
        Core Competencies <span style="flex:1;height:1px;background:#e5e7eb"></span>
      </h2>
      <div style="display:flex;flex-wrap:wrap;gap:0.6rem">
        ${['JavaScript (ES6+)', 'TypeScript', 'React / Next.js', 'Node.js / Express', 'GraphQL', 'System Architecture', 'CI/CD Pipelines', 'Jest / Cypress', 'Tailwind CSS', 'Redux / Zustand', 'Docker', 'AWS'].map(s => `<span class="badge" style="background:#f3f4f6;color:#374151;border:1px solid #e5e7eb;padding:0.4rem 1rem;font-size:0.85rem">${s}</span>`).join('')}
      </div>
    </section>

    <section style="margin-bottom:2.5rem">
      <h2 style="font-size:1.2rem;text-transform:uppercase;letter-spacing:0.1em;color:#2563eb;font-weight:700;margin-bottom:1.25rem;display:flex;align-items:center;gap:0.75rem">
        Education <span style="flex:1;height:1px;background:#e5e7eb"></span>
      </h2>
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:0.25rem">
          <strong style="font-size:1.15rem;color:#111827;font-weight:700">M.S. Computer Science</strong>
          <span style="font-size:0.9rem;color:#6b7280;font-family:monospace;background:#f3f4f6;padding:0.2rem 0.6rem;border-radius:6px;font-weight:600">2014 – 2016</span>
      </div>
      <div style="font-size:1rem;color:#2563eb;font-weight:600;margin-bottom:0.75rem">Stanford University</div>
      
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:0.25rem;margin-top:1.5rem">
          <strong style="font-size:1.15rem;color:#111827;font-weight:700">B.S. Software Engineering</strong>
          <span style="font-size:0.9rem;color:#6b7280;font-family:monospace;background:#f3f4f6;padding:0.2rem 0.6rem;border-radius:6px;font-weight:600">2010 – 2014</span>
      </div>
      <div style="font-size:1rem;color:#2563eb;font-weight:600;margin-bottom:0.75rem">University of California, Berkeley</div>
    </section>
  </div>`
);

export const resumeModernTemplate = () => stub(
  'Modern Resume', 'Two-column modern minimal resume', '#8b5cf6', '#09090b', '#fafafa',
  `<style>
    .resume-modern-grid { grid-template-columns: 320px 1fr; }
    .resume-main-content { padding: 4rem; }
    .resume-aside { padding: 3.5rem 2.5rem; }
    
    @media (max-width: 768px) {
      .resume-modern-grid { grid-template-columns: 1fr; }
      .resume-aside { padding: 2.5rem 1.5rem; text-align: center; }
      .resume-aside > div { display: flex; flex-direction: column; align-items: center; }
      .resume-aside h3 { text-align: center !important; }
      .resume-main-content { padding: 2rem 1.5rem; }
      .mobile-center-icon { justify-content: center !important; }
    }
  </style>
  <div class="resume-modern-grid" style="display:grid;min-height:100vh;max-width:1200px;margin:0 auto;background:#131316;box-shadow:0 0 50px rgba(0,0,0,0.5)">
    <aside class="resume-aside" style="background:linear-gradient(180deg, #18181b 0%, #09090b 100%);border-right:1px solid #27272a;position:relative;overflow:hidden">
      <div style="position:absolute;top:-50px;left:-50px;width:200px;height:200px;background:#8b5cf6;filter:blur(100px);opacity:0.15;border-radius:50%"></div>
      <div style="width:120px;height:120px;border-radius:30px;background:linear-gradient(135deg, #8b5cf6, #ec4899);margin-bottom:2rem;display:flex;align-items:center;justify-content:center;font-size:3rem;font-weight:900;color:#fff;box-shadow:0 15px 35px -10px rgba(139,92,246,0.5);transform:rotate(-5deg)">E</div>
      <h1 style="font-size:2rem;font-weight:800;margin-bottom:0.25rem;color:#fff">Edith</h1>
      <p style="color:#a1a1aa;font-size:1rem;margin-bottom:2.5rem;font-weight:500;letter-spacing:0.02em">Senior Software Engineer</p>
      
      <div style="margin-bottom:3rem">
        <h3 style="font-size:0.8rem;text-transform:uppercase;letter-spacing:0.15em;color:#71717a;margin-bottom:1rem;font-weight:700;text-align:left">Contact Info</h3>
        <div style="display:flex;flex-direction:column;gap:1rem;font-size:0.9rem;color:#d4d4d8">
          <div class="mobile-center-icon" style="display:flex;align-items:center;gap:0.75rem"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> edith@csedge.co</div>
          <div class="mobile-center-icon" style="display:flex;align-items:center;gap:0.75rem"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> github.com/edithdev</div>
          <div class="mobile-center-icon" style="display:flex;align-items:center;gap:0.75rem"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg> Remote, US</div>
        </div>
      </div>

      <div>
        <h3 style="font-size:0.8rem;text-transform:uppercase;letter-spacing:0.15em;color:#71717a;margin-bottom:1rem;font-weight:700;text-align:left">Tech Stack</h3>
        <div class="mobile-center-icon" style="display:flex;flex-wrap:wrap;gap:0.5rem">
          ${['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'Docker', 'GraphQL', 'Redis', 'Next.js'].map(s => `<span style="background:rgba(139,92,246,0.1);border:1px solid rgba(139,92,246,0.2);border-radius:8px;padding:0.4rem 0.8rem;font-size:0.85rem;color:#d8b4fe;font-weight:500">${s}</span>`).join('')}
        </div>
      </div>
    </aside>
    
    <main class="resume-main-content" style="background:#09090b">
      <section style="margin-bottom:4rem">
        <h2 style="font-size:2.5rem;font-weight:800;margin-bottom:1rem;color:#fff;display:flex;align-items:center;gap:1rem">
          Profile <span style="height:2px;flex:1;background:linear-gradient(90deg, #27272a, transparent)"></span>
        </h2>
        <p style="font-size:1.1rem;line-height:1.8;color:#a1a1aa;max-width:600px">Design-minded software engineer focused on building beautiful interfaces & experiences. With over 6 years of experience scaling consumer-facing applications, I bridge the gap between design and deep technical implementations.</p>
      </section>

      <section>
        <h2 style="font-size:2.5rem;font-weight:800;margin-bottom:2rem;color:#fff;display:flex;align-items:center;gap:1rem">
          Experience <span style="height:2px;flex:1;background:linear-gradient(90deg, #27272a, transparent)"></span>
        </h2>
        <div style="position:relative;padding-left:2rem;border-left:2px solid #27272a">
          ${[
    { role: 'Lead Frontend Engineer', co: 'TechNova', date: '2021 – Present', desc: 'Spearheaded the V2 redesign of the core product used by 2M+ MAUs. Migrated the entire mono-repo to Next.js 14 App Router and implemented dynamic edge rendering.' },
    { role: 'UI Engineer', co: 'StartupInc', date: '2018 – 2021', desc: 'Built a scalable component library utilized across 4 internal teams. Improved core web vitals by optimizing bundle sizes and implementing streaming SSR.' },
    { role: 'Software Developer', co: 'CodeWorks', date: '2016 – 2018', desc: 'Developed interactive data visualization dashboards using D3.js and React. Wrote end-to-end testing suites using Cypress to ensure 95% test coverage.' }
  ].map((item, i) => `
            <div class="card" style="margin-bottom:2rem;position:relative;background:#18181b;border:1px solid #27272a;box-shadow:none;border-radius:16px;padding:2rem">
              <div style="position:absolute;left:-2.5rem;top:2.5rem;width:16px;height:16px;border-radius:50%;background:#09090b;border:4px solid #8b5cf6;box-shadow:0 0 10px #8b5cf6"></div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.8rem;flex-wrap:wrap;gap:1rem">
                <div>
                  <h3 style="font-size:1.4rem;font-weight:800;color:#fff">${item.role}</h3>
                  <div style="color:#8b5cf6;font-weight:600;font-size:1.05rem;margin-top:0.2rem">${item.co}</div>
                </div>
                <div style="font-family:monospace;background:#27272a;padding:0.4rem 1rem;border-radius:999px;font-size:0.85rem;color:#d4d4d8;font-weight:600">${item.date}</div>
              </div>
              <p style="color:#a1a1aa;line-height:1.7;font-size:1rem;margin:0">${item.desc}</p>
            </div>
          `).join('')}
        </div>
      </section>
    </main>
  </div>`
);

export const resumeCreativeTemplate = () => stub(
  'Creative Resume', 'Bold design-forward visual resume', '#f43f5e', '#fafafa', '#0a0a0a',
  `<style>
    .creative-grid { grid-template-columns: 1fr 1fr; }
    .creative-hero { padding: 4rem 3rem; flex-direction: row; }
    .creative-hero-content { display: flex; justify-content: space-between; align-items: flex-end; flex-direction: row; width: 100%; }
    
    @media (max-width: 768px) {
      .creative-grid { grid-template-columns: 1fr; }
      .creative-hero { padding: 2.5rem 1.5rem; }
      .creative-hero-content { flex-direction: column-reverse; align-items: flex-start; gap: 2rem; }
      .creative-hero-content > div:last-child { width: 100%; display: flex; justify-content: flex-start; }
      .creative-hero h1 { font-size: 3rem !important; }
      .card { padding: 1.5rem !important; }
    }
  </style>
  <div style="max-width:900px;margin:3rem auto;padding:1rem">
    <div class="creative-hero" style="background:linear-gradient(135deg, #f43f5e 0%, #fb923c 100%);border-radius:32px;color:#fff;margin-bottom:2.5rem;position:relative;overflow:hidden;box-shadow:0 24px 50px -12px rgba(244, 63, 94, 0.4)">
      <div style="position:absolute;top:0;right:0;width:100%;height:100%;background:url('data:image/svg+xml;utf8,<svg viewBox=%220 0 100 100%22 xmlns=%22http://www.w3.org/2000/svg%22><filter id=%22noise%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/></filter><rect width=%22100%22 height=%22100%22 filter=%22url(%23noise)%22 opacity=%220.08%22/></svg>');opacity:0.4;mix-blend-mode:overlay"></div>
      <div class="creative-hero-content" style="position:relative;z-index:2">
        <div>
          <span style="font-family:monospace;letter-spacing:0.2em;text-transform:uppercase;font-size:0.9rem;opacity:0.9;display:block;margin-bottom:1rem;background:rgba(255,255,255,0.2);padding:0.4rem 1rem;border-radius:999px;backdrop-filter:blur(10px);width:fit-content">Available for hiring</span>
          <h1 style="font-size:4rem;font-weight:900;margin-bottom:0.5rem;line-height:1.1;letter-spacing:-0.04em">Edith</h1>
          <p style="font-size:1.4rem;opacity:0.9;font-weight:500;max-width:400px;line-height:1.4">Senior UI/UX Engineer & Creative Technologist.</p>
        </div>
        <div style="text-align:right">
          <div style="width:140px;height:140px;border-radius:50%;background:#fff;padding:6px;box-shadow:0 20px 40px rgba(0,0,0,0.2)">
            <img src="https://placehold.co/400x400/222/fff?text=Edith" style="width:100%;height:100%;border-radius:50%;object-fit:cover" />
          </div>
        </div>
      </div>
    </div>

    <div class="creative-grid" style="display:grid;gap:2rem">
      <div class="card" style="border-radius:24px;border:none;background:#fff;box-shadow:0 12px 32px -12px rgba(0,0,0,0.06);padding:2.5rem">
        <div style="width:48px;height:48px;border-radius:14px;background:#fef2f2;color:#f43f5e;display:flex;align-items:center;justify-content:center;margin-bottom:1.5rem">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
        </div>
        <h3 style="font-size:1.6rem;font-weight:800;margin-bottom:2rem;color:#171717">Experience</h3>
        ${[
    { r: 'Design Systems Lead', c: 'Linearity', y: '2022—2025' },
    { r: 'Senior Frontend Artist', c: 'Creativ Studio', y: '2019—2022' },
    { r: 'Interactive Designer', c: 'WebSolutions', y: '2016—2019' }
  ].map(e => `
        <div style="margin-bottom:2rem;position:relative">
          <div style="font-family:monospace;color:#f43f5e;font-size:0.85rem;font-weight:700;margin-bottom:0.5rem">${e.y}</div>
          <div style="font-size:1.25rem;font-weight:800;color:#171717;margin-bottom:0.25rem">${e.r}</div>
          <div style="font-size:1rem;color:#737373;font-weight:500">${e.c}</div>
        </div>`).join('')}
      </div>

      <div style="display:flex;flex-direction:column;gap:2rem">
        <div class="card" style="border-radius:24px;border:none;background:#fff;box-shadow:0 12px 32px -12px rgba(0,0,0,0.06);padding:2.5rem;flex:1">
          <div style="width:48px;height:48px;border-radius:14px;background:#fff7ed;color:#ea580c;display:flex;align-items:center;justify-content:center;margin-bottom:1.5rem">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
          </div>
          <h3 style="font-size:1.6rem;font-weight:800;margin-bottom:2rem;color:#171717">Toolkit</h3>
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem">
            ${['Figma', 'React', 'Framer Motion', 'Tailwind', 'WebGL', 'Three.js', 'Next.js', 'GSAP', 'Vite'].map(s => `<span style="background:#f5f5f5;color:#404040;padding:0.6rem 1.25rem;border-radius:12px;font-weight:600;font-size:0.9rem;border:1px solid #e5e5e5">${s}</span>`).join('')}
          </div>
        </div>

        <a href="mailto:hello@edith.design" class="card" style="border-radius:24px;background:#171717;color:#fff;padding:2.5rem;text-decoration:none;display:flex;align-items:center;justify-content:space-between;group;transition:all 0.3s">
          <div>
            <div style="color:#a3a3a3;font-size:0.9rem;font-weight:600;margin-bottom:0.25rem;text-transform:uppercase;letter-spacing:0.1em">Let's talk</div>
            <div style="font-size:1.6rem;font-weight:800">hello@edith.design</div>
          </div>
          <div style="width:48px;height:48px;border-radius:50%;background:#333;display:flex;align-items:center;justify-content:center;color:#fff">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
          </div>
        </a>
      </div>
    </div>
  </div>`
);
