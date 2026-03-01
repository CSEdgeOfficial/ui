export const industrialMonoTemplate = (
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
    const formatDateRange = (start: string, end?: string, current?: boolean) => {
        const s = new Date(start).getFullYear();
        if (isNaN(s)) return start;
        if (current) return `${s} — Now`;
        const e = new Date(end || '').getFullYear();
        return isNaN(e) ? s : `${s} — ${e}`;
    };

    return `
<!DOCTYPE html>
<!--
  Generated with CSEdge Portfolio Builder
  https://csedge.co
  Author: CSEdge - Empowering Developers Worldwide
  Template: Industrial Mono
-->
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name || 'Portfolio'} | Industrial Mono</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;700&display=swap" rel="stylesheet">
    <style>
        :root {
            --bg: #ffffff;
            --text: #000000;
            --border: #000000;
            --accent: #ff0000;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
            font-family: 'Space Grotesk', sans-serif;
            background-color: var(--bg);
            color: var(--text);
            line-height: 1.2;
            word-break: break-word;
        }

        .grid-container {
            display: grid;
            grid-template-columns: repeat(12, 1fr);
            min-height: 100vh;
            border-left: 2px solid var(--border);
        }

        .grid-item {
            border-bottom: 2px solid var(--border);
            border-right: 2px solid var(--border);
            padding: 2rem;
        }

        .header-main {
            grid-column: span 12;
            padding: 8vh 4vw;
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
        }

        .name {
            font-size: clamp(4rem, 15vw, 15rem);
            font-weight: 700;
            line-height: 0.8;
            letter-spacing: -0.05em;
            margin-bottom: 2rem;
            text-transform: uppercase;
        }

        .about {
            font-size: clamp(1.5rem, 4vw, 3rem);
            grid-column: span 8;
            line-height: 1.1;
            padding: 4rem;
            border-right: 2px solid var(--border);
            border-bottom: 2px solid var(--border);
        }

        .stats-sidebar {
            grid-column: span 4;
            display: flex;
            flex-direction: column;
        }

        .stat-box {
            flex: 1;
            padding: 2rem;
            border-bottom: 2px solid var(--border);
            border-right: 2px solid var(--border);
        }

        .section-label {
            font-size: 0.8rem;
            text-transform: uppercase;
            font-weight: 700;
            margin-bottom: 2rem;
            display: block;
        }

        .section-title {
            grid-column: span 12;
            font-size: clamp(3rem, 8vw, 8rem);
            font-weight: 700;
            text-transform: uppercase;
            padding: 2rem 4vw;
            background: var(--text);
            color: var(--bg);
            line-height: 1;
        }

        .project-card {
            grid-column: span 6;
            display: flex;
            flex-direction: column;
            border-bottom: 2px solid var(--border);
            border-right: 2px solid var(--border);
            text-decoration: none;
            color: inherit;
        }

        .project-img {
            width: 100%;
            aspect-ratio: 1;
            object-fit: cover;
            filter: grayscale(1) contrast(1.2);
            border-bottom: 2px solid var(--border);
            transition: filter 0.3s;
        }

        .project-card:hover .project-img {
            filter: grayscale(0);
        }

        .project-info {
            padding: 2rem;
        }

        .experience-row {
            grid-column: span 12;
            display: grid;
            grid-template-columns: repeat(12, 1fr);
            border-bottom: 2px solid var(--border);
        }

        .exp-date { grid-column: span 2; padding: 2rem; border-right: 2px solid var(--border); font-weight: 700; }
        .exp-main { grid-column: span 10; padding: 2rem; border-right: 2px solid var(--border); }

        .skills-container {
            grid-column: span 12;
            display: grid;
            grid-template-columns: repeat(4, 1fr);
        }

        .skill-item {
            padding: 2rem;
            border-right: 2px solid var(--border);
            border-bottom: 2px solid var(--border);
        }

        .skill-name { font-size: 1.5rem; font-weight: 700; text-transform: uppercase; }

        footer {
            grid-column: span 12;
            padding: 8vh 4vw;
            background: var(--text);
            color: var(--bg);
            text-align: center;
        }

        .footer-cta {
            font-size: clamp(3rem, 10vw, 10rem);
            font-weight: 700;
            text-transform: uppercase;
            line-height: 0.8;
            margin-bottom: 4rem;
        }

        @media (max-width: 900px) {
            .about, .stats-sidebar, .project-card, .exp-date, .exp-main, .skills-container {
                grid-column: span 12;
            }
            .skills-container { grid-template-columns: 1fr; }
            .exp-date { border-right: none; border-bottom: 2px solid var(--border); }
        }
    </style>
</head>
<body>
    <div class="grid-container">
        <header class="header-main">
            <span class="section-label">IDENTIFIED AS</span>
            <h1 class="name">${name || 'NONAME'}</h1>
            <div style="display: flex; gap: 2rem; font-weight: 700; text-transform: uppercase;">
                ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" target="_blank" style="color: inherit; text-decoration: none;" title="LinkedIn"><i class="fab fa-linkedin"></i></a>` : ''}
                ${socialLinks.github ? `<a href="${socialLinks.github}" target="_blank" style="color: inherit; text-decoration: none;" title="GitHub"><i class="fab fa-github"></i></a>` : ''}
                ${socialLinks.twitter ? `<a href="${socialLinks.twitter}" target="_blank" style="color: inherit; text-decoration: none;" title="X"><i class="fab fa-x-twitter"></i></a>` : ''}
                ${socialLinks.instagram ? `<a href="${socialLinks.instagram}" target="_blank" style="color: inherit; text-decoration: none;" title="Instagram"><i class="fab fa-instagram"></i></a>` : ''}
                ${socialLinks.website ? `<a href="${socialLinks.website}" target="_blank" style="color: inherit; text-decoration: none;" title="Website"><i class="fas fa-globe"></i></a>` : ''}
            </div>
        </header>

        <div class="about">
            <span class="section-label">OBJECTIVE</span>
            ${about || 'SYSTEMATICALLY CONSTRUCTING DIGITAL ENVIRONMENTS THROUGH MULTI-DISCIPLINARY DESIGN AND ENGINEERING.'}
        </div>

        <div class="stats-sidebar">
            <div class="stat-box">
                <span class="section-label">CONTACT</span>
                <div style="font-weight: 700; font-size: 1.2rem;">${contactLinks.email}</div>
                ${contactLinks.phone ? `<div style="font-weight: 500; font-size: 1rem; margin-top: 1rem;">${contactLinks.phone}</div>` : ''}
            </div>
            <div class="stat-box">
                <span class="section-label">LANGUAGES</span>
                ${languages.map(l => `<div style="font-weight: 700; margin-bottom: 0.5rem; text-transform: uppercase;">${l.name} / ${l.proficiency}</div>`).join('')}
            </div>
        </div>

        ${projects.length > 0 ? `
        <h2 class="section-title">MANIFESTO</h2>
        ${projects.map(p => `
        <a href="${p.url || '#'}" class="project-card">
            <img src="${p.image || `https://placehold.co/800x800/000/fff?text=${encodeURIComponent(p.title)}`}" class="project-img" alt="${p.title}">
            <div class="project-info">
                <span class="section-label">PROJECT</span>
                <h3 style="font-size: 2rem; font-weight: 700; text-transform: uppercase;">${p.title}</h3>
                <p style="margin-top: 1rem; opacity: 0.7;">${p.description}</p>
            </div>
        </a>
        `).join('')}
        ` : ''}

        ${experience.length > 0 ? `
        <h2 class="section-title">CHRONOLOGY</h2>
        ${experience.map(exp => `
        <div class="experience-row">
            <div class="exp-date">${formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</div>
            <div class="exp-main">
                <h3 style="font-size: 1.5rem; font-weight: 700; text-transform: uppercase;">${exp.role}</h3>
                <p style="font-weight: 500; margin-top: 0.5rem; color: var(--accent);">${exp.company}</p>
                <p style="margin-top: 1rem; opacity: 0.7;">${exp.description || ''}</p>
            </div>
        </div>
        `).join('')}
        ` : ''}

        ${skills.length > 0 ? `
        <h2 class="section-title">CAPABILITIES</h2>
        <div class="skills-container">
            ${skills.map(s => `
            <div class="skill-item">
                <div class="skill-name">${s.name}</div>
                <div style="margin-top: 1rem; font-size: 0.8rem; font-weight: 700; opacity: 0.5;">${s.level || 'OPTIMIZED'}</div>
            </div>
            `).join('')}
        </div>
        ` : ''}

        ${education.length > 0 ? `
        <h2 class="section-title">FORMATION</h2>
        ${education.map(edu => `
        <div class="experience-row">
            <div class="exp-date">${edu.startDate.split('-')[0]} — ${edu.endDate?.split('-')[0] || 'NOW'}</div>
            <div class="exp-main">
                <h3 style="font-size: 1.5rem; font-weight: 700; text-transform: uppercase;">${edu.degree}</h3>
                <p style="font-weight: 500; margin-top: 0.5rem;">${edu.institution}</p>
            </div>
        </div>
        `).join('')}
        ` : ''}

        ${testimonials.length > 0 ? `
        <h2 class="section-title">EVIDENCE</h2>
        ${testimonials.map(t => `
        <div class="experience-row">
            <div class="exp-date">VERIFIED</div>
            <div class="exp-main">
                <p style="font-size: 1.5rem; font-weight: 400; font-style: italic;">"${t.text}"</p>
                <p style="margin-top: 2rem; font-weight: 700; text-transform: uppercase;">${t.name} / ${t.role}</p>
            </div>
        </div>
        `).join('')}
        ` : ''}

        <footer>
            <div class="footer-cta">INITIATE CONNECTION</div>
            <a href="mailto:${contactLinks.email}" style="color: inherit; font-size: 2rem; font-weight: 700; text-decoration: underline;">${contactLinks.email}</a>
            <div style="margin-top: 4rem; font-size: 0.8rem; opacity: 0.5; text-transform: uppercase; letter-spacing: 0.2em;">
                &copy; ${new Date().getFullYear()} ${name || 'SYSTEM'} CORE / ALL RIGHTS RESERVED
            </div>
        </footer>
    </div>
</body>
</html>
    `;
};
