export const modernTemplate = (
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
  socialLinks: { linkedin?: string; twitter?: string; github?: string; instagram?: string; website?: string } = {},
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
  // Calculate colors based on theme for consistent design
  const isDark = isColorDark(theme.bgColor);
  const accentColor = theme.accentColor || (isDark ? '#ff7e5f' : '#0099cc');
  const secondaryAccent = isDark ? '#36d1dc' : '#5b86e5';
  const cardBg = isDark ? adjustColorLight(theme.bgColor, 0.05) : '#ffffff';
  const navBg = isDark ? adjustColorLight(theme.bgColor, 0.02) : 'rgba(255, 255, 255, 0.95)';
  const borderColor = isDark ? '#333333' : '#e5e7eb';
  const mutedText = isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)';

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
    Template: Modern Portfolio
  -->
  <html lang="en" class="scroll-smooth">
  <head>
    <meta charset="UTF-8">
    <title>${name || 'Portfolio'}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css" />
    <style>
      :root {
        --bg-color: ${theme.bgColor};
        --text-color: ${theme.textColor};
        --accent-color: ${accentColor};
        --secondary-accent: ${secondaryAccent};
        --card-bg: ${cardBg};
        --nav-bg: ${navBg};
        --border-color: ${borderColor};
        --muted-text: ${mutedText};
      }
      
      * { margin: 0; padding: 0; box-sizing: border-box; }
      
      body { 
        font-family: 'Outfit', sans-serif; 
        background-color: var(--bg-color); 
        color: var(--text-color);
        line-height: 1.6;
        overflow-x: hidden;
      }
      
      /* Scrollbar */
      ::-webkit-scrollbar { width: 8px; }
      ::-webkit-scrollbar-track { background: var(--bg-color); }
      ::-webkit-scrollbar-thumb { background: var(--accent-color); border-radius: 4px; }
      
      /* Navbar */
      .navbar {
        position: fixed; top: 0; left: 0; width: 100%; z-index: 1000;
        background: var(--nav-bg);
        backdrop-filter: blur(12px);
        border-bottom: 1px solid var(--border-color);
        transition: all 0.3s ease;
      }
      .nav-container {
        max-width: 1200px; margin: 0 auto; padding: 1rem 2rem;
        display: flex; justify-content: space-between; align-items: center;
      }
      .logo { font-weight: 700; font-size: 1.5rem; background: linear-gradient(135deg, var(--accent-color), var(--secondary-accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
      
      .nav-links { display: none; gap: 2rem; }
      @media(min-width: 768px) { .nav-links { display: flex; } }
      .nav-link { color: var(--text-color); text-decoration: none; font-weight: 500; transition: color 0.3s; }
      .nav-link:hover { color: var(--accent-color); }

      /* Hero */
      .hero {
        min-height: 100vh;
        display: flex; align-items: center; justify-content: center;
        position: relative; padding: 6rem 2rem 4rem;
        overflow: hidden;
      }
      .hero-bg {
        position: absolute; inset: 0; z-index: -1;
        background: radial-gradient(circle at 10% 20%, ${isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)'} 0%, transparent 20%),
                    radial-gradient(circle at 90% 80%, ${isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)'} 0%, transparent 20%);
      }
      .hero-content {
        max-width: 1200px; width: 100%;
        display: grid; grid-template-columns: 1fr; gap: 4rem; align-items: center;
      }
      @media(min-width: 900px) { .hero-content { grid-template-columns: 1.2fr 1fr; } }
      
      .hero-text h1 {
        font-size: clamp(2.5rem, 5vw, 4.5rem);
        line-height: 1.1; font-weight: 800; margin-bottom: 1.5rem;
        letter-spacing: -0.02em;
      }
      .hero-tagline {
        font-size: 1.2rem; margin-bottom: 2.5rem; color: var(--muted-text); max-width: 600px;
      }
      .btn {
        display: inline-flex; align-items: center; gap: 0.5rem;
        padding: 0.8rem 2rem; border-radius: 50px;
        font-weight: 600; text-decoration: none; transition: transform 0.2s, box-shadow 0.2s;
      }
      .btn-primary {
        background: linear-gradient(135deg, var(--accent-color), var(--secondary-accent));
        color: white; box-shadow: 0 4px 15px rgba(0,0,0,0.2);
      }
      .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(0,0,0,0.3); }

      /* Stats / Grid for Hero Image */
      .hero-visual {
        position: relative; display: flex; justify-content: center;
      }
      .profile-blob {
        width: 300px; height: 300px; border-radius: 50%;
        object-fit: cover; border: 4px solid var(--card-bg);
        box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        z-index: 2; position: relative;
        animation: float 6s ease-in-out infinite;
      }
      @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }

      /* Sections General */
      .section { padding: 6rem 2rem; }
      .container { max-width: 1200px; margin: 0 auto; }
      .section-header { margin-bottom: 4rem; text-align: center; }
      .section-title {
        font-size: 2.5rem; font-weight: 700; margin-bottom: 1rem;
        background: linear-gradient(135deg, var(--accent-color), var(--secondary-accent));
        -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        display: inline-block;
      }
      
      /* Skills */
      .skills-container { display: grid; gap: 2rem; }
      .skill-category h3 { font-size: 1.2rem; margin-bottom: 1rem; opacity: 0.9; }
      .skill-cloud { display: flex; flex-wrap: wrap; gap: 0.8rem; }
      .skill-pill {
        padding: 0.6rem 1.2rem; border-radius: 12px;
        background: var(--card-bg); border: 1px solid var(--border-color);
        font-weight: 500; font-size: 0.95rem; display: flex; align-items: center; gap: 0.5rem;
        transition: all 0.2s;
      }
      .skill-pill:hover {
        border-color: var(--accent-color); transform: translateY(-3px);
        box-shadow: 0 5px 15px rgba(0,0,0,0.05);
      }
      .skill-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent-color); }

      /* Experience Timeline */
      .timeline { position: relative; max-width: 800px; margin: 0 auto; }
      .timeline::before {
        content: ''; position: absolute; left: 0; top: 0; bottom: 0;
        width: 2px; background: var(--border-color);
        display: none; /* Mobile hidden by default, can act differently if needed */
      }
      @media(min-width: 768px) { .timeline::before { display: block; left: 50%; transform: translateX(-1px); } }

      .timeline-item {
        margin-bottom: 3rem; position: relative; width: 100%;
        display: flex; flex-direction: column; gap: 1rem;
      }
      @media(min-width: 768px) {
        .timeline-item { flex-direction: row; justify-content: center; align-items: center; gap: 4rem; }
        .timeline-item:nth-child(even) { flex-direction: row-reverse; }
        .timeline-content { width: 45%; text-align: right; }
        .timeline-item:nth-child(even) .timeline-content { text-align: left; }
        .timeline-date { width: 45%; text-align: left; }
        .timeline-item:nth-child(even) .timeline-date { text-align: right; }
      }

      .timeline-dot {
        width: 16px; height: 16px; background: var(--accent-color);
        border-radius: 50%; border: 4px solid var(--bg-color);
        box-shadow: 0 0 0 2px var(--accent-color);
        position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
        display: none; z-index: 5;
      }
      @media(min-width: 768px) { .timeline-dot { display: block; } }

      .timeline-card {
        background: var(--card-bg); padding: 1.5rem; border-radius: 16px;
        border: 1px solid var(--border-color);
        box-shadow: 0 4px 20px rgba(0,0,0,0.05);
      }
      .role { font-weight: 700; font-size: 1.1rem; color: var(--text-color); }
      .company { color: var(--accent-color); font-weight: 500; font-size: 0.95rem; margin-bottom: 0.5rem; }
      .desc { font-size: 0.9rem; opacity: 0.8; }
      .date-badge {
        display: inline-block; padding: 0.3rem 0.8rem; border-radius: 20px;
        background: ${isDark ? 'rgba(255,255,255,0.1)' : '#f0f0f0'};
        font-size: 0.85rem; font-weight: 500;
      }

      /* Projects Grid */
      .projects-grid {
        display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem;
      }
      .project-card {
        background: var(--card-bg); border-radius: 20px; overflow: hidden;
        border: 1px solid var(--border-color); transition: all 0.3s ease;
        display: flex; flex-direction: column;
      }
      .project-card:hover { transform: translateY(-10px); box-shadow: 0 20px 40px rgba(0,0,0,0.15); }
      .project-img {
        width: 100%; height: 200px; object-fit: cover; background: var(--border-color);
      }
      .project-body { padding: 1.5rem; flex: 1; display: flex; flex-direction: column; }
      .project-title { font-size: 1.25rem; font-weight: 700; margin-bottom: 0.5rem; }
      .project-desc { 
        font-size: 0.95rem; opacity: 0.8; margin-bottom: 1.5rem; flex: 1;
        display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
      }
      .project-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: auto; }
      .tag { font-size: 0.75rem; padding: 0.2rem 0.6rem; border-radius: 4px; background: ${isDark ? 'rgba(255,255,255,0.1)' : '#f1f5f9'}; }

      /* Footer */
      footer {
        padding: 4rem 2rem; text-align: center; border-top: 1px solid var(--border-color);
        background: var(--card-bg); margin-top: 4rem;
      }
      .social-links { display: flex; justify-content: center; gap: 1.5rem; margin-bottom: 2rem; }
      .social-icon {
        width: 45px; height: 45px; border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        background: ${isDark ? 'rgba(255,255,255,0.05)' : '#f8f9fa'};
        color: var(--text-color); font-size: 1.2rem; transition: all 0.2s;
      }
      .social-icon:hover { background: var(--accent-color); color: white; transform: translateY(-3px); }
    </style>
  </head>
  <body>
    <!-- Navbar -->
    <nav class="navbar">
      <div class="nav-container">
        <a href="#" class="logo">${name || 'Portfolio'}</a>
        <div class="nav-links">
          <a href="#about" class="nav-link">About</a>
          <a href="#skills" class="nav-link">Skills</a>
          <a href="#projects" class="nav-link">Projects</a>
          <a href="#experience" class="nav-link">Experience</a>
          <a href="#contact" class="nav-link">Contact</a>
        </div>
      </div>
    </nav>

    <!-- Hero -->
    <section id="about" class="hero">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <div class="hero-text" data-aos="fade-right">
          <div class="hero-tagline">Hello, I'm</div>
          <h1>${name || 'Your Name'}</h1>
          <p class="hero-tagline" style="margin-bottom: 2rem;">
            ${about ? about.substring(0, 150) + (about.length > 150 ? '...' : '') : 'A creative developer building amazing digital experiences.'}
          </p>
          <div class="flex gap-4">
             ${socialLinks.github ? `<a href="${socialLinks.github}" target="_blank" class="btn btn-primary"><i class="fab fa-github"></i> GitHub</a>` : ''}
             ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" target="_blank" class="btn" style="background:${isDark ? 'rgba(255,255,255,0.1)' : '#eee'}"><i class="fab fa-linkedin"></i> LinkedIn</a>` : ''}
          </div>
        </div>
        <div class="hero-visual" data-aos="zoom-in">
          <img src="${image || `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'User')}&background=random&size=300`}" alt="${name}" class="profile-blob">
        </div>
      </div>
    </section>

    <!-- Skills -->
    ${skills.length > 0 ? `
    <section id="skills" class="section">
      <div class="container">
        <div class="section-header" data-aos="fade-up">
          <h2 class="section-title">Skills & Expertise</h2>
        </div>
        <div class="skills-container">
          ${(() => {
        const categorized: Record<string, typeof skills> = {};
        let hasCategories = false;
        skills.forEach(s => {
          const cat = s.category || 'Tech Stack';
          if (s.category) hasCategories = true;
          if (!categorized[cat]) categorized[cat] = [];
          categorized[cat].push(s);
        });

        return Object.entries(categorized).map(([category, items], idx) => `
              <div class="skill-category" data-aos="fade-up" data-aos-delay="${idx * 100}">
                ${hasCategories ? `<h3>${category}</h3>` : ''}
                <div class="skill-cloud">
                  ${items.map(s => `
                    <div class="skill-pill">
                      <div class="skill-dot"></div>
                      <span>${s.name}</span>
                      ${s.level ? `<span style="opacity:0.6; font-size:0.8em; margin-left:0.2em">(${s.level})</span>` : ''}
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('');
      })()}
        </div>
      </div>
    </section>
    ` : ''}

    <!-- Projects -->
    ${projects.length > 0 ? `
    <section id="projects" class="section" style="background: var(--card-bg)">
      <div class="container">
        <div class="section-header" data-aos="fade-up">
          <h2 class="section-title">Featured Projects</h2>
        </div>
        <div class="projects-grid">
          ${projects.map((p, idx) => `
            <article class="project-card" data-aos="fade-up" data-aos-delay="${idx * 100}">
              <div class="project-img-wrapper" style="overflow:hidden">
                 <img 
                   src="${p.image || `https://placehold.co/600x400/222/white?text=${encodeURIComponent(p.title)}`}" 
                   alt="${p.title}" 
                   class="project-img"
                 >
              </div>
              <div class="project-body">
                <h3 class="project-title">${p.title}</h3>
                <p class="project-desc">${p.description}</p>
                <div class="project-tags">
                  ${(p.tags || []).map(t => `<span class="tag">#${t}</span>`).join('')}
                </div>
                ${p.url ? `
                <a href="${p.url}" target="_blank" class="btn btn-primary" style="margin-top:1.5rem; text-align:center; justify-content:center; font-size:0.9rem; padding:0.6rem 0;">View Project</a>
                ` : ''}
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>
    ` : ''}

    <!-- Experience -->
    ${experience.length > 0 ? `
    <section id="experience" class="section">
      <div class="container">
        <div class="section-header" data-aos="fade-up">
          <h2 class="section-title">Work Experience</h2>
        </div>
        <div class="timeline">
          ${experience.map((exp, idx) => `
            <div class="timeline-item" data-aos="fade-up">
              <div class="timeline-dot"></div>
              <div class="timeline-date">
                <span class="date-badge">${formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</span>
              </div>
              <div class="timeline-content">
                <div class="timeline-card">
                  <div class="role">${exp.role}</div>
                  <div class="company">${exp.company}</div>
                  <div class="desc">${exp.description || ''}</div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
    ` : ''}

     <!-- Education -->
    ${education.length > 0 ? `
    <section id="education" class="section" style="background: var(--card-bg)">
      <div class="container">
        <div class="section-header" data-aos="fade-up">
          <h2 class="section-title">Education</h2>
        </div>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:1.5rem">
           ${education.map(edu => `
             <div style="padding:1.5rem; border:1px solid var(--border-color); border-radius:12px; background:var(--bg-color)" data-aos="fade-up">
               <h3 style="font-weight:700; font-size:1.1rem">${edu.degree}</h3>
               <div style="color:var(--accent-color); font-weight:500; margin-bottom:0.5rem">${edu.institution}</div>
               <div style="font-size:0.9rem; opacity:0.8">${formatDateRange(edu.startDate, edu.endDate)}</div>
             </div>
           `).join('')}
        </div>
      </div>
    </section>
    ` : ''}

    <!-- Certifications & Awards -->
    ${(certifications.length > 0 || awards.length > 0) ? `
    <section class="section">
      <div class="container">
        <div class="section-header" data-aos="fade-up">
          <h2 class="section-title">Recognition</h2>
        </div>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:2rem">
          ${certifications.map(cert => `
            <div class="timeline-card" data-aos="fade-up" style="border-left: 4px solid var(--accent-color)">
              <div style="font-size: 0.8rem; font-weight: 600; color: var(--muted-text); margin-bottom: 0.5rem;">${formatDate(cert.date)}</div>
              <div class="role" style="font-size: 1.1rem;">${cert.name}</div>
              <div class="company">${cert.issuer}</div>
              ${cert.url ? `<a href="${cert.url}" target="_blank" class="nav-link" style="font-size: 0.8rem; display: inline-block; margin-top: 1rem;">Verify Credential <i class="fas fa-external-link-alt"></i></a>` : ''}
            </div>
          `).join('')}
          ${awards.map(award => `
            <div class="timeline-card" data-aos="fade-up" style="border-left: 4px solid var(--secondary-accent)">
              <div style="font-size: 0.8rem; font-weight: 600; color: var(--muted-text); margin-bottom: 0.5rem;">${new Date(award.date).getFullYear()}</div>
              <div class="role" style="font-size: 1.1rem;">${award.name}</div>
              <div class="company">${award.issuer}</div>
              ${award.description ? `<p class="desc" style="margin-top: 0.5rem;">${award.description}</p>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    </section>
    ` : ''}

    <!-- Testimonials -->
    ${testimonials.length > 0 ? `
    <section class="section" style="background: var(--card-bg)">
      <div class="container">
        <div class="section-header" data-aos="fade-up">
          <h2 class="section-title">Client Feedback</h2>
        </div>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap:2rem">
          ${testimonials.map(t => `
            <div class="timeline-card" data-aos="fade-up" style="position: relative; padding: 2.5rem;">
              <i class="fas fa-quote-left" style="position: absolute; top: 1.5rem; left: 1.5rem; opacity: 0.1; font-size: 2rem;"></i>
              <p class="desc" style="font-style: italic; font-size: 1.05rem; line-height: 1.7; margin-bottom: 2rem; position: relative; z-index: 1;">
                ${t.text}
              </p>
              <div style="display: flex; align-items: center; gap: 1rem;">
                <div style="width: 3rem; height: 3rem; border-radius: 50%; background: linear-gradient(135deg, var(--accent-color), var(--secondary-accent)); display: flex; align-items: center; justify-content: center; color: white; font-weight: 800;">
                  ${t.name.charAt(0)}
                </div>
                <div>
                  <div style="font-weight: 700;">${t.name}</div>
                  <div style="font-size: 0.85rem; opacity: 0.6;">${t.role} ${t.company ? `@ ${t.company}` : ''}</div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
    ` : ''}

    <!-- Languages -->
    ${languages.length > 0 ? `
    <section class="section">
      <div class="container">
        <div class="section-header" data-aos="fade-up">
          <h2 class="section-title">Languages</h2>
        </div>
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 1.5rem;">
          ${languages.map(lang => `
            <div class="skill-pill" data-aos="zoom-in" style="padding: 1rem 2rem;">
              <i class="fas fa-language" style="color: var(--accent-color)"></i>
              <span style="font-weight: 700;">${lang.name}</span>
              <span style="opacity: 0.6; font-size: 0.85rem;">— ${lang.proficiency}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
    ` : ''}

    <!-- Footer -->
    <footer id="contact">
      <div class="container">
        <h2 style="font-size:2rem; font-weight:700; margin-bottom:2rem">Let's Connect</h2>
        <div class="social-links">
           ${contactLinks.email ? `<a href="mailto:${contactLinks.email}" class="social-icon" title="Email"><i class="fas fa-envelope"></i></a>` : ''}
           ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" target="_blank" class="social-icon" title="LinkedIn"><i class="fab fa-linkedin-in"></i></a>` : ''}
            ${socialLinks.twitter ? `<a href="${socialLinks.twitter}" target="_blank" class="social-icon" title="X"><i class="fab fa-x-twitter"></i></a>` : ''}
           ${socialLinks.github ? `<a href="${socialLinks.github}" target="_blank" class="social-icon" title="GitHub"><i class="fab fa-github"></i></a>` : ''}
            ${socialLinks.instagram ? `<a href="${socialLinks.instagram}" target="_blank" class="social-icon" title="Instagram"><i class="fab fa-instagram"></i></a>` : ''}
            ${socialLinks.website ? `<a href="${socialLinks.website}" target="_blank" class="social-icon" title="Website"><i class="fas fa-globe"></i></a>` : ''}
        </div>
        <p style="opacity:0.6; font-size:0.9rem">© ${new Date().getFullYear()} ${name}.</p>
      </div>
    </footer>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js"></script>
    <script>
      AOS.init({ duration: 800, once: true, offset: 50 });
    </script>
  </body>
  </html>
  `;
};

// Helpers
function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) } : { r: 0, g: 0, b: 0 };
}
function rgbToHex(r: number, g: number, b: number) {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
function isColorDark(color: string) {
  const rgb = hexToRgb(color);
  return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000 < 128;
}
function adjustColorLight(color: string, amount: number) {
  const rgb = hexToRgb(color);
  const adjust = (val: number) => Math.max(0, Math.min(255, Math.round(val + amount * 255)));
  return rgbToHex(adjust(rgb.r), adjust(rgb.g), adjust(rgb.b));
}