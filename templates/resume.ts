/**
 * Professional Resume-Style Portfolio Template
 * A clean, ATS-friendly template that presents information in resume format
 */

// Helper functions for color manipulation
function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16),
    }
    : { r: 0, g: 0, b: 0 };
}

function rgbToHex(r: number, g: number, b: number): string {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function isColorDark(color: string): boolean {
  const rgb = hexToRgb(color);
  const brightness = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
  return brightness < 128;
}

function adjustColorLight(color: string, amount: number): string {
  const rgb = hexToRgb(color);
  const adjust = (val: number) =>
    Math.max(0, Math.min(255, Math.round(val + amount * 255)));
  return rgbToHex(adjust(rgb.r), adjust(rgb.g), adjust(rgb.b));
}

export const resumeTemplate = (
  name: string,
  about: string,
  image: string | null,
  aboutImage: string | null,
  projects: {
    title: string;
    description: string;
    url?: string;
    image?: string;
    tags?: string[];
  }[] = [],
  socialLinks: { linkedin?: string; twitter?: string; github?: string } = {},
  contactLinks: { email: string; phone?: string } = { email: "" },
  theme: { bgColor: string; textColor: string; accentColor?: string },
  skills: { name: string; level?: string; category?: string }[] = [],
  experience: {
    role: string;
    company: string;
    startDate: string;
    endDate?: string;
    currentlyWorking?: boolean;
    description?: string;
  }[] = [],
  education: {
    degree: string;
    institution: string;
    field?: string;
    startDate: string;
    endDate?: string;
    description?: string;
    gpa?: string;
    degreeType?: string; // e.g. "Bachelor's", "Master's" fallback
  }[] = [],
  certifications: { name: string; issuer: string; date: string; url?: string }[] = [],
  languages: { name: string; proficiency: string }[] = [],
  testimonials: { name: string; role: string; company?: string; text: string }[] = [],
  awards: { name: string; issuer: string; date: string; description?: string }[] = []
): string => {
  const isDark = isColorDark(theme.bgColor);
  // Robust accent color selection
  const accentColor = theme.accentColor || (isDark ? "#3b82f6" : "#2563eb");
  const secondaryAccent = isDark ? "#8b5cf6" : "#7c3aed";
  const cardBg = isDark ? adjustColorLight(theme.bgColor, 0.08) : "#ffffff";
  const borderColor = isDark ? "#374151" : "#e5e7eb";
  const mutedText = isDark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.6)";

  // Robust date formatter
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr; // Return original if not parseable
      return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(date);
    } catch (e) {
      return dateStr;
    }
  };

  const formatDateRange = (start: string, end?: string, current?: boolean) => {
    const s = formatDate(start);
    if (!s) return "";
    if (current) return `${s} - Present`;
    const e = formatDate(end);
    return e ? `${s} - ${e}` : s;
  };

  return `
<!DOCTYPE html>
<!--
  Generated with CSEdge Portfolio Builder
  https://csedge.co
  Author: CSEdge - Empowering Developers Worldwide
  Template: Professional Resume
-->
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name || "Portfolio"} - Professional Resume</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-color: ${theme.bgColor};
      --text-color: ${theme.textColor};
      --accent-color: ${accentColor};
      --card-bg: ${cardBg};
      --border-color: ${borderColor};
      --muted-text: ${mutedText};
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Inter', sans-serif;
      background: linear-gradient(135deg, ${isDark ? 'var(--bg-color), rgba(15, 23, 42, 0.8)' : 'var(--bg-color), #f1f5f9'});
      background-size: 400% 400%;
      animation: gradientBG 15s ease infinite;
      color: var(--text-color);
      line-height: 1.6;
      font-size: 15px;
      padding: 3rem 1rem;
    }

    @keyframes gradientBG {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    /* Container for the paper look */
    .resume-container {
      max-width: 900px;
      margin: 0 auto;
      background: var(--card-bg);
      border-radius: 16px;
      box-shadow: 
        0 20px 50px rgba(0,0,0, ${isDark ? '0.5' : '0.1'}),
        0 4px 15px rgba(0,0,0, ${isDark ? '0.3' : '0.05'});
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    /* Header Section - Flexible Layout */
    .header {
      padding: 3rem;
      background: linear-gradient(to right, ${isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc'}, var(--card-bg));
      border-bottom: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    @media (min-width: 768px) {
      .header {
        flex-direction: row;
        align-items: center;
        text-align: left;
      }
    }

    .header-image-wrapper {
        flex-shrink: 0;
        display: flex;
        justify-content: center; /* Center on mobile */
    }

    @media (min-width: 768px) {
      .header-image-wrapper {
        justify-content: flex-start;
      }
    }

    .profile-img {
      width: 140px;
      height: 140px;
      border-radius: 50%;
      object-fit: cover;
      border: 4px solid var(--card-bg);
      box-shadow: 0 0 0 2px var(--accent-color);
    }

    .header-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .name {
      font-size: 2.5rem;
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.1;
      color: var(--text-color);
    }

    .tagline {
      font-size: 1.1rem;
      color: var(--accent-color);
      font-weight: 500;
      opacity: 0.9;
    }

    .header-contact {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      margin-top: 1rem;
      font-size: 0.9rem;
      color: var(--muted-text);
    }

    .contact-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-color);
      text-decoration: none;
      padding: 0.4rem 0.8rem;
      border-radius: 6px;
      background: ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'};
      transition: all 0.2s;
    }

    .contact-link:hover {
      background: var(--accent-color);
      color: white;
      transform: translateY(-1px);
    }

    /* Main Content Area */
    .main-grid {
      display: grid;
      grid-template-columns: 1fr;
      /* If dense data, layout might need sidebar logic, but strictly requested robust one-col is safer usually */
    }

    .content-section {
      padding: 2.5rem 3rem;
      border-bottom: 1px solid var(--border-color);
    }
    
    .content-section:last-child {
      border-bottom: none;
    }

    .section-title {
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--accent-color);
      font-weight: 700;
      margin-bottom: 1.5rem;
      display: flex;
      align-items: center;
      gap: 0.8rem;
    }

    .section-title::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--border-color);
      opacity: 0.5;
    }

    /* Summary */
    .summary-text {
      font-size: 1.05rem;
      line-height: 1.7;
      color: var(--text-color);
      opacity: 0.9;
    }

    /* Skills */
    .skills-category {
      margin-bottom: 1.5rem;
    }
    
    .skills-category-title {
        font-weight: 600;
        font-size: 0.95rem;
        margin-bottom: 0.8rem;
        color: var(--text-color);
    }

    .skills-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
    }

    .skill-pill {
      font-size: 0.85rem;
      padding: 0.3rem 0.8rem;
      border-radius: 50px;
      background: ${isDark ? 'rgba(255,255,255,0.08)' : '#eef2f6'};
      color: var(--text-color);
      border: 1px solid transparent;
      font-weight: 500;
    }

    /* Timeline Items (Experience / Education) */
    .timeline {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .timeline-item {
      display: grid;
      grid-template-columns: 1fr;
      gap: 0.5rem;
    }

    @media(min-width: 640px) {
        .timeline-item {
            grid-template-columns: 180px 1fr; /* Sidebar style date for cleaner look */
            gap: 2rem;
        }
    }

    .ti-date {
        font-size: 0.9rem;
        color: var(--muted-text);
        font-weight: 500;
        padding-top: 0.2rem;
    }

    .ti-content {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    .ti-title {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-color);
    }

    .ti-subtitle {
        font-size: 1rem;
        color: var(--accent-color);
        font-weight: 500;
    }

    .ti-desc {
        font-size: 0.95rem;
        color: var(--text-color);
        opacity: 0.85;
        white-space: pre-line; /* Preserves line breaks in user input */
    }

    /* Projects Grid */
    .projects-container {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 1.5rem;
    }

    .project-card {
        background: ${isDark ? 'rgba(255,255,255,0.03)' : '#fff'};
        border: 1px solid var(--border-color);
        border-radius: 10px;
        padding: 1.5rem;
        transition: transform 0.2s, box-shadow 0.2s;
        display: flex;
        flex-direction: column;
        height: 100%;
    }

    .project-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 10px 20px -5px rgba(0,0,0,0.1);
        border-color: var(--accent-color);
    }

    .pc-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 0.8rem;
    }

    .pc-title {
        font-weight: 700;
        font-size: 1.05rem;
        color: var(--text-color);
    }

    .pc-link {
        color: var(--muted-text);
        transition: color 0.2s;
    }
    .pc-link:hover { color: var(--accent-color); }

    .pc-desc {
        font-size: 0.9rem;
        color: var(--muted-text);
        margin-bottom: 1rem;
        flex: 1;
        display: -webkit-box;
        -webkit-line-clamp: 4; /* Prevent super long descriptions from breaking grid */
        -webkit-box-orient: vertical;
        overflow: hidden;
    }

    .pc-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        font-size: 0.75rem;
    }
    
    .pc-tag {
        padding: 0.2rem 0.5rem;
        border-radius: 4px;
        background: ${isDark ? 'rgba(255,255,255,0.1)' : '#f1f5f9'};
        color: var(--text-color);
        font-weight: 500;
    }

    /* Certifications Wrapper */
    .certs-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 1rem;
    }
    
    .cert-item {
        display: flex;
        flex-direction: column;
        padding: 1rem;
        background: ${isDark ? 'rgba(255,255,255,0.03)' : '#fafafa'};
        border-radius: 8px;
        border: 1px solid transparent;
    }

    .cert-item:hover {
        border-color: var(--border-color);
        background: var(--card-bg);
    }

    @media print {
      body { background: white; padding: 0; font-size: 12pt; }
      .resume-container { box-shadow: none; border: none; width: 100%; max-width: none; }
      .header, .content-section { padding: 1.5rem 0; page-break-inside: avoid; }
      .contact-link { background: none; padding: 0; color: black; }
      /* Hide URL icons in print if distracting, but keep links */
    }
  </style>
</head>
<body>
  <div class="resume-container">
    
    <!-- HEADER -->
    <header class="header">
      ${image ? `
      <div class="header-image-wrapper">
        <img src="${image}" alt="Profile" class="profile-img">
      </div>
      ` : ''}
      
      <div class="header-content">
        <h1 class="name">${name || "Your Name"}</h1>
        ${about ? `<div class="tagline">${about.substring(0, 120)}${about.length > 120 ? '...' : ''}</div>` : ''}
        
        <div class="header-contact">
          ${contactLinks.email ? `
            <a href="mailto:${contactLinks.email}" class="contact-link">
              <i class="fas fa-envelope"></i> ${contactLinks.email}
            </a>
          ` : ''}
          ${contactLinks.phone ? `
            <a href="tel:${contactLinks.phone}" class="contact-link">
              <i class="fas fa-phone"></i> ${contactLinks.phone}
            </a>
          ` : ''}
          ${socialLinks.linkedin ? `
            <a href="${socialLinks.linkedin}" target="_blank" class="contact-link">
              <i class="fab fa-linkedin"></i> LinkedIn
            </a>
          ` : ''}
          ${socialLinks.github ? `
            <a href="${socialLinks.github}" target="_blank" class="contact-link">
              <i class="fab fa-github"></i> GitHub
            </a>
          ` : ''}
          ${socialLinks.twitter ? `
            <a href="${socialLinks.twitter}" target="_blank" class="contact-link">
              <i class="fab fa-twitter"></i> Twitter
            </a>
          ` : ''}
        </div>
      </div>
    </header>

    <!-- MAIN SECTIONS -->
    <div class="main-grid">
      
      <!-- ABOUT (Full text) -->
      ${about && about.length > 120 ? `
      <section class="content-section">
        <h2 class="section-title"><i class="fas fa-user-circle"></i> Professional Summary</h2>
        <p class="summary-text">${about}</p>
      </section>
      ` : ''}

       <!-- SKILLS (Top priority) -->
      ${skills.length > 0 ? `
      <section class="content-section">
        <h2 class="section-title"><i class="fas fa-layer-group"></i> Skills & Expertise</h2>
        <div class="skills-wrapper">
          ${(() => {
        const categorized: Record<string, typeof skills> = {};
        let hasCategories = false;

        skills.forEach(skill => {
          const cat = skill.category || 'Expertise';
          if (skill.category) hasCategories = true;
          if (!categorized[cat]) categorized[cat] = [];
          categorized[cat].push(skill);
        });

        // If no explicit categories used by user, just dump them in one nice list
        if (!hasCategories && categorized['Expertise']) {
          return `
                <div class="skills-list">
                    ${categorized['Expertise'].map(s => `<span class="skill-pill">${s.name}</span>`).join('')}
                </div>
                `;
        }

        // Otherwise show styled categories
        return Object.entries(categorized).map(([category, categorySkills]) => `
              <div class="skills-category">
                <div class="skills-category-title">${category}</div>
                <div class="skills-list">
                  ${categorySkills.map(s => `
                    <span class="skill-pill">${s.name}${s.level ? ` • ${s.level}` : ''}</span>
                  `).join('')}
                </div>
              </div>
            `).join('');
      })()}
        </div>
      </section>
      ` : ''}

      <!-- EXPERIENCE -->
      ${experience.length > 0 ? `
      <section class="content-section">
        <h2 class="section-title"><i class="fas fa-briefcase"></i> Experience</h2>
        <div class="timeline">
          ${experience.map(exp => `
            <div class="timeline-item">
              <div class="ti-date">
                ${formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}
              </div>
              <div class="ti-content">
                <div class="ti-title">${exp.role}</div>
                <div class="ti-subtitle">${exp.company}</div>
                ${exp.description ? `<div class="ti-desc">${exp.description}</div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <!-- PROJECTS -->
      ${projects.length > 0 ? `
      <section class="content-section">
        <h2 class="section-title"><i class="fas fa-code-branch"></i> Projects</h2>
        <div class="projects-container">
          ${projects.map(proj => `
            <div class="project-card">
              <div class="pc-header">
                <div class="pc-title">${proj.title}</div>
                ${proj.url ? `<a href="${proj.url}" target="_blank" class="pc-link"><i class="fas fa-external-link-alt"></i></a>` : ''}
              </div>
              <div class="pc-desc">${proj.description}</div>
              <div class="pc-tags">
                ${(proj.tags || []).map(t => `<span class="pc-tag">#${t}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <!-- EDUCATION -->
      ${education.length > 0 ? `
      <section class="content-section">
        <h2 class="section-title"><i class="fas fa-graduation-cap"></i> Education</h2>
        <div class="timeline">
          ${education.map(edu => `
            <div class="timeline-item">
              <div class="ti-date">
                 ${formatDateRange(edu.startDate, edu.endDate)}
              </div>
              <div class="ti-content">
                <div class="ti-title">${edu.degree} ${edu.field ? `in ${edu.field}` : ''}</div>
                <div class="ti-subtitle">${edu.institution}</div>
                ${edu.gpa ? `<div style="font-size:0.9rem; opacity:0.8;">GPA: ${edu.gpa}</div>` : ''}
                ${edu.description ? `<div class="ti-desc">${edu.description}</div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <!-- CERTIFICATIONS & AWARDS -->
      ${(certifications.length > 0 || awards.length > 0) ? `
      <section class="content-section">
        <h2 class="section-title"><i class="fas fa-certificate"></i> Honors & Certifications</h2>
        <div class="timeline">
           ${certifications.map(cert => `
             <div class="timeline-item">
               <div class="ti-date">${formatDate(cert.date)}</div>
               <div class="ti-content">
                 <div class="ti-title">${cert.name}</div>
                 <div class="ti-subtitle">${cert.issuer}</div>
                 ${cert.url ? `<a href="${cert.url}" target="_blank" class="contact-link" style="font-size: 0.8rem; width: fit-content; margin-top: 0.5rem;"><i class="fas fa-link"></i> Verify</a>` : ''}
               </div>
             </div>
           `).join('')}
           ${awards.map(award => `
             <div class="timeline-item">
               <div class="ti-date">${new Date(award.date).getFullYear()}</div>
               <div class="ti-content">
                 <div class="ti-title">${award.name}</div>
                 <div class="ti-subtitle">${award.issuer}</div>
                 ${award.description ? `<div class="ti-desc">${award.description}</div>` : ''}
               </div>
             </div>
           `).join('')}
        </div>
      </section>
      ` : ''}

      <!-- TESTIMONIALS -->
      ${testimonials.length > 0 ? `
      <section class="content-section">
        <h2 class="section-title"><i class="fas fa-quote-right"></i> Professional References</h2>
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          ${testimonials.map(t => `
            <div style="padding: 1.5rem; background: ${isDark ? 'rgba(255,255,255,0.02)' : '#fcfcfc'}; border-left: 2px solid var(--accent-color); border-radius: 4px;">
              <p class="ti-desc" style="font-style: italic; margin-bottom: 1rem;">"${t.text}"</p>
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <div style="font-weight: 700; font-size: 0.95rem;">${t.name}</div>
                  <div style="font-size: 0.8rem; opacity: 0.6;">${t.role} ${t.company ? `@ ${t.company}` : ''}</div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <!-- LANGUAGES -->
      ${languages.length > 0 ? `
      <section class="content-section">
        <h2 class="section-title"><i class="fas fa-language"></i> Languages</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem;">
          ${languages.map(lang => `
            <div class="cert-item" style="flex-direction: row; justify-content: space-between; align-items: center; padding: 0.8rem 1.2rem;">
              <div style="font-weight: 600;">${lang.name}</div>
              <div style="font-size: 0.8rem; color: var(--accent-color); font-weight: 500;">${lang.proficiency}</div>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <footer style="text-align:center; padding:2rem 1rem; font-size:0.875rem; opacity:0.7; border-top:1px solid #e5e7eb; margin-top:3rem">
        <p>&copy; ${new Date().getFullYear()} ${name || "Portfolio"}</p>
      </footer>
    </div>
  </div>
</body>
</html>
  `;
};
