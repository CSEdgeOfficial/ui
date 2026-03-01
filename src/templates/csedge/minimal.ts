export const minimalTemplate = (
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
  }[] = [],
  certifications: { name: string; issuer: string; date: string; url?: string }[] = [],
  languages: { name: string; proficiency: string }[] = [],
  testimonials: { name: string; role: string; company?: string; text: string }[] = [],
  awards: { name: string; issuer: string; date: string; description?: string }[] = []
): string => {
  // Use a strictly monochrome palette with a single accent
  const isDark = isColorDark(theme.bgColor);
  const accentColor = theme.accentColor || (isDark ? '#e0e0e0' : '#1a1a1a');
  const secondaryText = isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)';
  const border = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';

  // Helper for dates
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr;
      return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(date);
    } catch { return dateStr; }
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
    Template: Minimalist
  -->
  <html lang="en" class="scroll-smooth">
  <head>
    <meta charset="UTF-8">
    <title>${name || 'Portfolio'}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
    <style>
      :root {
        --bg: ${theme.bgColor};
        --text: ${theme.textColor};
        --accent: ${accentColor};
        --secondary: ${secondaryText};
        --border: ${border};
        --container-width: 900px;
      }
      
      * { margin: 0; padding: 0; box-sizing: border-box; }
      
      body { 
        font-family: 'Inter', sans-serif; 
        background-color: var(--bg); 
        color: var(--text);
        line-height: 1.6;
        font-size: 16px;
        -webkit-font-smoothing: antialiased;
      }
      
      a { color: inherit; text-decoration: none; transition: opacity 0.2s; }
      a:hover { opacity: 0.7; }

      .container {
        max-width: var(--container-width);
        margin: 0 auto;
        padding: 2rem 1.5rem;
      }
      
      @media (min-width: 768px) {
        .container { padding: 4rem 2rem; }
      }

      /* Typography */
      h1, h2, h3 { font-weight: 400; color: var(--text); }
      
      h1 { 
        font-family: 'Playfair Display', serif;
        font-size: clamp(2.5rem, 8vw, 5rem);
        line-height: 1.1;
        margin-bottom: 2rem;
        letter-spacing: -0.02em;
      }
      
      h2 {
        font-family: 'Inter', sans-serif;
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.15em;
        margin-bottom: 2rem;
        color: var(--secondary);
        border-bottom: 1px solid var(--border);
        padding-bottom: 1rem;
        position: sticky; top: 0; background: var(--bg); z-index: 10;
        padding-top: 1rem;
      }
      
      p { color: var(--secondary); margin-bottom: 1.5rem; max-width: 65ch; }

      /* Hero */
      .hero { padding: 2rem 0 4rem; }
      @media (min-width: 768px) { .hero { padding: 4rem 0 8rem; } }

      .hero-bio { 
        font-size: 1.1rem; line-height: 1.7; color: var(--text); 
        max-width: 600px; 
      }
      @media (min-width: 768px) { .hero-bio { font-size: 1.35rem; line-height: 1.8; } }

      .socials { 
        display: flex; gap: 1rem; margin-top: 2rem; font-size: 0.9rem; flex-wrap: wrap; 
      }
      .social-link { 
        border-bottom: 1px solid var(--border); padding-bottom: 2px; white-space: nowrap;
      }

      /* Grid Layouts */
      .grid-section { margin-bottom: 6rem; }
      @media (max-width: 768px) { .grid-section { margin-bottom: 4rem; } }
      
      /* Experience - Minimal List */
      .exp-item { 
        display: flex; 
        flex-direction: column;
        gap: 0.5rem;
        padding: 1.5rem 0;
        border-bottom: 1px solid var(--border);
      }
      @media(min-width: 768px) {
        .exp-item { 
            display: grid;
            grid-template-columns: 200px 1fr;
            gap: 2rem;
            padding: 2rem 0;
        }
      }
      .exp-date { font-size: 0.85rem; color: var(--secondary); font-variant-numeric: tabular-nums; opacity: 0.8; }
      .exp-role { font-size: 1.1rem; font-weight: 500; margin-bottom: 0.25rem; color: var(--text); }
      .exp-company { font-size: 1rem; color: var(--secondary); margin-bottom: 0.5rem; display: block; }
      .exp-desc { font-size: 0.95rem; line-height: 1.6; margin-top: 0.5rem; }

      /* Projects - Large Cards */
      .project-item { margin-bottom: 4rem; }
      @media (min-width: 768px) { .project-item { margin-bottom: 6rem; } }

      .project-img { 
        width: 100%; 
        aspect-ratio: 4/3; 
        object-fit: cover; 
        background: var(--border);
        margin-bottom: 1.5rem;
        filter: grayscale(100%);
        transition: filter 0.3s;
        border-radius: 4px;
      }
      @media (min-width: 768px) {
        .project-img { aspect-ratio: 16/9; margin-bottom: 2rem; }
      }
      
      .project-item:hover .project-img { filter: grayscale(0%); }
      
      .project-title { 
        font-family: 'Playfair Display', serif; 
        font-size: 1.75rem; 
        margin-bottom: 0.5rem; 
        line-height: 1.2;
      }
      @media (min-width: 768px) { .project-title { font-size: 2.5rem; margin-bottom: 1rem; } }

      .project-meta { 
        display: flex; gap: 0.5rem; flex-wrap: wrap; 
        font-size: 0.8rem; color: var(--secondary); margin-bottom: 1rem; 
      }
      .project-meta span::after { content: "/"; margin-left: 0.5rem; opacity: 0.5; }
      .project-meta span:last-child::after { content: ""; }
      
      /* Skills - Simple List */
      .skills-list { 
        display: flex; 
        flex-wrap: wrap; 
        gap: 0.8rem; 
      }
      .skill-tag {
        font-size: 0.85rem;
        padding: 0.4rem 1rem;
        border: 1px solid var(--border);
        border-radius: 100px;
        white-space: nowrap;
      }

      /* Simple Lists for Education, Awards, Languages */
      .simple-list { display: flex; flex-direction: column; gap: 1.5rem; }
      .list-item { border-bottom: 1px solid var(--border); padding-bottom: 1.5rem; }
      .list-item-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.25rem; flex-wrap: wrap; gap: 0.5rem; }
      .list-item-title { font-size: 1.1rem; font-weight: 500; color: var(--text); }
      .list-item-subtitle { font-size: 0.95rem; color: var(--secondary); }
      .list-item-meta { font-size: 0.85rem; color: var(--secondary); opacity: 0.8; }

      /* Testimonials - Italic Cards */
      .testimonial-grid { display: grid; grid-template-columns: 1fr; gap: 2rem; }
      @media (min-width: 768px) { .testimonial-grid { grid-template-columns: 1fr 1fr; } }
      .testimonial-item { border-left: 2px solid var(--accent); padding-left: 1.5rem; }
      .testimonial-text { font-family: 'Playfair Display', serif; font-size: 1.1rem; font-style: italic; margin-bottom: 1rem; color: var(--text); line-height: 1.5; }
      .testimonial-author { font-size: 0.9rem; font-weight: 500; }
      .testimonial-company { font-size: 0.85rem; color: var(--secondary); }

      footer { 
        border-top: 1px solid var(--border); 
        padding-top: 3rem; 
        display: flex; 
        flex-direction: column;
        gap: 1rem;
        font-size: 0.9rem; 
        color: var(--secondary); 
      }
      @media (min-width: 768px) {
        footer { flex-direction: row; justify-content: space-between; padding-top: 4rem; }
      }
    </style>
  </head>
  <body>
    <div class="container">
      <!-- Hero -->
      <header class="hero">
        <h1>${name || 'Your Name'}</h1>
        <p class="hero-bio">
          ${about || 'Creative professional based in the world.'}
        </p>
        <div class="socials">
          ${contactLinks.email ? `<a href="mailto:${contactLinks.email}" class="social-link">Email</a>` : ''}
          ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" target="_blank" class="social-link">LinkedIn</a>` : ''}
          ${socialLinks.github ? `<a href="${socialLinks.github}" target="_blank" class="social-link">GitHub</a>` : ''}
          ${socialLinks.twitter ? `<a href="${socialLinks.twitter}" target="_blank" class="social-link">Twitter</a>` : ''}
          ${contactLinks.phone ? `<a href="tel:${contactLinks.phone}" class="social-link">Phone</a>` : ''}
        </div>
      </header>

      <!-- Projects -->
      ${projects.length > 0 ? `
      <section class="grid-section" id="projects">
        <h2>Selected Works</h2>
        <div>
          ${projects.map(p => `
            <article class="project-item">
              ${p.url ? `<a href="${p.url}" target="_blank">` : ''}
                <img src="${p.image || `https://placehold.co/1200x800/e0e0e0/333?text=${encodeURIComponent(p.title)}`}" alt="${p.title}" class="project-img">
                <h3 class="project-title">${p.title} <span style="font-size: 1rem; opacity: 0.5; vertical-align: middle;">↗</span></h3>
              ${p.url ? `</a>` : ''}
              <div class="project-meta">
                ${(p.tags || []).slice(0, 4).map(t => `<span>${t}</span>`).join('')}
              </div>
              <p>${p.description}</p>
            </article>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <!-- Experience -->
      ${experience.length > 0 ? `
      <section class="grid-section" id="experience">
        <h2>Experience</h2>
        <div>
          ${experience.map(exp => `
            <div class="exp-item">
              <div class="exp-date">${formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</div>
              <div>
                <div class="exp-role">${exp.role}</div>
                <div class="exp-company">${exp.company}</div>
                <p class="exp-desc">${exp.description || ''}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <!-- Awards -->
      ${awards.length > 0 ? `
      <section class="grid-section" id="awards">
        <h2>Awards & Honors</h2>
        <div class="simple-list">
          ${awards.map(award => `
            <div class="list-item">
              <div class="list-item-header">
                <div class="list-item-title">${award.name}</div>
                <div class="list-item-meta">${formatDate(award.date)}</div>
              </div>
              <div class="list-item-subtitle">${award.issuer}</div>
              ${award.description ? `<p style="margin-top: 0.5rem; font-size: 0.9rem;">${award.description}</p>` : ''}
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <!-- Education -->
      ${education.length > 0 ? `
      <section class="grid-section" id="education">
        <h2>Education</h2>
        <div class="simple-list">
          ${education.map(edu => `
            <div class="list-item">
              <div class="list-item-header">
                <div class="list-item-title">${edu.degree}</div>
                <div class="list-item-meta">${formatDateRange(edu.startDate, edu.endDate)}</div>
              </div>
              <div class="list-item-subtitle">${edu.institution}${edu.field ? ` · ${edu.field}` : ''}</div>
              ${edu.gpa ? `<div class="list-item-meta" style="margin-top: 0.25rem;">GPA: ${edu.gpa}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <!-- Certifications -->
      ${certifications.length > 0 ? `
      <section class="grid-section" id="certifications">
        <h2>Certifications</h2>
        <div class="simple-list">
          ${certifications.map(cert => `
            <div class="list-item">
              <div class="list-item-header">
                <div class="list-item-title">${cert.name}</div>
                <div class="list-item-meta">${formatDate(cert.date)}</div>
              </div>
              <div class="list-item-subtitle">${cert.issuer}</div>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <!-- Testimonials -->
      ${testimonials.length > 0 ? `
      <section class="grid-section" id="testimonials">
        <h2>Testimonials</h2>
        <div class="testimonial-grid">
          ${testimonials.map(t => `
            <div class="testimonial-item">
              <div class="testimonial-text">"${t.text}"</div>
              <div class="testimonial-author">${t.name}</div>
              <div class="testimonial-company">${t.role}${t.company ? `, ${t.company}` : ''}</div>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <!-- Languages -->
      ${languages.length > 0 ? `
      <section class="grid-section" id="languages">
        <h2>Languages</h2>
        <div class="skills-list">
          ${languages.map(l => `<span class="skill-tag">${l.name} · ${l.proficiency}</span>`).join('')}
        </div>
      </section>
      ` : ''}

      <!-- Skills -->
      ${skills.length > 0 ? `
      <section class="grid-section" id="skills">
        <h2>Technical Skills</h2>
        <div class="skills-list">
          ${skills.map(s => `<span class="skill-tag">${s.name}</span>`).join('')}
        </div>
      </section>
      ` : ''}

      <!-- Footer -->
      <footer>
        <div>&copy; ${new Date().getFullYear()} ${name}</div>
        <div>Built with <a href="https://csedge.co" target="_blank" style="color:inherit; text-decoration:none; font-weight:600">CSEdge</a></div>
      </footer>
    </div>
  </body>
  </html>
  `;
};

function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) } : { r: 0, g: 0, b: 0 };
}
function isColorDark(color: string) {
  const rgb = hexToRgb(color);
  return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000 < 128;
}
