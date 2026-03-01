export const creativeStudioTemplate = (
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
    const accent = theme.accentColor || '#ff3e00';
    const bg = theme.bgColor || '#000000';
    const text = theme.textColor || '#ffffff';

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
  Template: Creative Studio
-->
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name || 'Portfolio'} | Creative Studio</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --bg: ${bg};
            --text: ${text};
            --accent: ${accent};
            --surface: rgba(255, 255, 255, 0.03);
            --surface-hover: rgba(255, 255, 255, 0.08);
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
            font-family: 'Outfit', sans-serif;
            background-color: var(--bg);
            color: var(--text);
            line-height: 1.1;
            overflow-x: hidden;
            padding: 0 4vw;
        }

        .container { max-width: 1400px; margin: 0 auto; }

        header {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 10vh 0;
        }

        .tagline {
            font-size: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 0.4em;
            margin-bottom: 2rem;
            color: var(--accent);
            font-weight: 700;
        }

        .name {
            font-size: clamp(3.5rem, 12vw, 10rem);
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: -0.05em;
            line-height: 0.85;
            margin-left: -0.04em;
        }

        .about {
            font-size: clamp(1.25rem, 3.5vw, 2.75rem);
            font-weight: 400;
            max-width: 850px;
            margin-top: 3rem;
            line-height: 1.15;
            opacity: 0.5;
        }

        .nav-links {
            margin-top: 5rem;
            display: flex;
            flex-wrap: wrap;
            gap: 2.5rem;
        }

        .nav-link {
            text-decoration: none;
            color: inherit;
            font-weight: 600;
            font-size: 1rem;
            display: flex;
            align-items: center;
            gap: 0.4rem;
            transition: all 0.3s;
            opacity: 0.6;
            text-transform: uppercase;
            letter-spacing: 0.1em;
        }

        .nav-link:hover { 
            color: var(--accent); 
            opacity: 1;
            transform: translateY(-2px);
        }

        section { padding: 15vh 0; border-top: 1px solid var(--surface); }

        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            margin-bottom: 8vh;
        }

        .section-title {
            font-size: clamp(2.5rem, 6vw, 5rem);
            font-weight: 700;
            text-transform: uppercase;
            line-height: 0.9;
        }

        .project-list {
            display: grid;
            grid-template-columns: 1fr;
            gap: 12vh;
        }

        .project-item {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 5vw;
            align-items: center;
            text-decoration: none;
            color: inherit;
        }

        .project-img-box {
            background: var(--surface);
            overflow: hidden;
            aspect-ratio: 14/9;
            clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
            transition: clip-path 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .project-item:hover .project-img-box {
            clip-path: polygon(2% 2%, 98% 2%, 98% 98%, 2% 98%);
        }

        .project-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            filter: grayscale(1);
            transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .project-item:hover .project-img {
            filter: grayscale(0);
            transform: scale(1.05);
        }

        .project-meta { 
            font-size: 0.75rem; 
            margin-bottom: 1.5rem; 
            opacity: 0.4; 
            font-weight: 700;
            letter-spacing: 0.2em;
        }
        
        .project-name { 
            font-size: clamp(2rem, 4vw, 3.5rem); 
            font-weight: 700; 
            margin-bottom: 1.5rem;
        }

        .tag-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.75rem;
            margin-top: 2rem;
        }

        .tag {
            font-size: 0.7rem;
            padding: 0.4rem 0.8rem;
            border: 1px solid var(--surface);
            border-radius: 100px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            opacity: 0.5;
        }

        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 1.5rem;
        }

        .skill-box {
            padding: 2.5rem;
            background: var(--surface);
            transition: background 0.3s;
        }
        
        .skill-box:hover {
            background: var(--surface-hover);
        }

        .skill-name { font-size: 1.75rem; font-weight: 700; margin-bottom: 0.5rem; }

        .experience-item {
            padding: 3rem 0;
            border-bottom: 1px solid var(--surface);
            display: grid;
            grid-template-columns: 180px 1fr auto;
            align-items: center;
            gap: 3rem;
            transition: all 0.3s;
        }
        
        .experience-item:hover {
            padding-left: 2rem;
            background: var(--surface);
        }

        .testimonial-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
            gap: 2rem;
        }

        @media (max-width: 900px) {
            .project-item { grid-template-columns: 1fr; gap: 3rem; }
            .experience-item { grid-template-columns: 1fr; gap: 0.5rem; }
            .nav-links { gap: 1.5rem; }
            .testimonial-grid { grid-template-columns: 1fr; }
        }

        footer {
            padding: 15vh 0;
            text-align: center;
        }
        
        .cta-text {
            font-size: clamp(3rem, 12vw, 9rem);
            font-weight: 900;
            text-transform: uppercase;
            margin-bottom: 3rem;
            transition: all 0.4s;
            cursor: pointer;
            display: inline-block;
            letter-spacing: -0.02em;
        }
        
        .cta-text:hover {
            color: var(--accent);
            transform: skewX(-5deg);
        }
        
        .copyright {
            font-size: 0.7rem;
            opacity: 0.3;
            letter-spacing: 0.3em;
            text-transform: uppercase;
            margin-top: 5rem;
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <div class="tagline">DISTINGUISHED CREATIVE PARTNER</div>
            <h1 class="name">${name || 'Studio X'}</h1>
            <p class="about">${about || 'Fusing strategy with avant-garde design to build digital ecosystems that resonate globally.'}</p>
            <div class="nav-links">
                ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" class="nav-link" target="_blank">LINKEDIN <i class="fas fa-arrow-right"></i></a>` : ''}
                ${socialLinks.github ? `<a href="${socialLinks.github}" class="nav-link" target="_blank">GITHUB <i class="fas fa-arrow-right"></i></a>` : ''}
                ${socialLinks.twitter ? `<a href="${socialLinks.twitter}" class="nav-link" target="_blank">TWITTER <i class="fas fa-arrow-right"></i></a>` : ''}
                ${contactLinks.email ? `<a href="mailto:${contactLinks.email}" class="nav-link">CONTACT <i class="fas fa-arrow-right"></i></a>` : ''}
            </div>
        </header>

        ${projects.length > 0 ? `
        <section id="work">
            <div class="section-header">
                <h2 class="section-title">Selected<br>Works</h2>
                <div style="font-size: 1.5rem; font-weight: 700; opacity: 0.2;">/ ${projects.length}</div>
            </div>
            <div class="project-list">
                ${projects.map((p, i) => `
                <a href="${p.url || '#'}" class="project-item">
                    <div class="project-img-box" style="order: ${i % 2 === 0 ? 0 : 1}">
                        <img src="${p.image || `https://placehold.co/1200x800/111/fff?text=${encodeURIComponent(p.title)}`}" class="project-img" alt="${p.title}">
                    </div>
                    <div>
                        <div class="project-meta">CHAPTER 0${i + 1}</div>
                        <h3 class="project-name">${p.title}</h3>
                        <p style="opacity: 0.5; font-size: 1.1rem; line-height: 1.6; max-width: 500px;">${p.description}</p>
                        ${p.tags ? `
                        <div class="tag-row">
                            ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
                        </div>
                        ` : ''}
                    </div>
                </a>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${experience.length > 0 ? `
        <section id="experience">
            <h2 class="section-title" style="margin-bottom: 8vh;">Professional<br>Timeline</h2>
            <div class="experience-list">
                ${experience.map(exp => `
                <div class="experience-item">
                    <div style="opacity: 0.3; font-weight: 700; letter-spacing: 0.1em; font-size: 0.9rem;">${formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</div>
                    <div>
                        <div style="font-size: 1.75rem; font-weight: 700; text-transform: uppercase;">${exp.role}</div>
                        <div style="opacity: 0.5; margin-top: 0.5rem; font-weight: 500;">${exp.company}</div>
                    </div>
                    <div style="color: var(--accent); font-weight: 900; opacity: 0.3;">0${experience.indexOf(exp) + 1}</div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${skills.length > 0 ? `
        <section id="skills">
            <h2 class="section-title" style="margin-bottom: 8vh;">Expertise &<br>Abilities</h2>
            <div class="skills-grid">
                ${skills.map(s => `
                <div class="skill-box">
                    <div class="skill-name">${s.name}</div>
                    <div style="opacity: 0.3; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.1em; font-weight: 700;">${s.level || 'Mastery'}</div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${education.length > 0 || certifications.length > 0 ? `
        <section id="scholastics">
            <h2 class="section-title" style="margin-bottom: 8vh;">Credentials &<br>Form</h2>
            <div class="skills-grid">
                ${education.map(edu => `
                <div class="skill-box">
                    <div style="opacity: 0.3; font-size: 0.7rem; margin-bottom: 1rem; font-weight: 700; letter-spacing: 0.2em;">${edu.startDate.split('-')[0]} — ${edu.endDate?.split('-')[0] || 'PRESENT'}</div>
                    <div style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">${edu.degree}</div>
                    <div style="opacity: 0.5; font-size: 0.9rem;">${edu.institution}</div>
                </div>
                `).join('')}
                ${certifications.map(cert => `
                <div class="skill-box" style="border-top: 2px solid var(--accent)">
                    <div style="opacity: 0.3; font-size: 0.7rem; margin-bottom: 1rem; font-weight: 700; letter-spacing: 0.2em;">CERTIFIED ${cert.date.split('-')[0]}</div>
                    <div style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">${cert.name}</div>
                    <div style="opacity: 0.5; font-size: 0.9rem;">${cert.issuer}</div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${awards.length > 0 ? `
        <section id="awards">
            <h2 class="section-title" style="margin-bottom: 8vh;">Honors &<br>Recognition</h2>
            <div class="experience-list">
                ${awards.map(award => `
                <div class="experience-item">
                    <div style="opacity: 0.3; font-weight: 700; letter-spacing: 0.1em; font-size: 0.9rem;">${award.date.split('-')[0]}</div>
                    <div>
                        <div style="font-size: 1.5rem; font-weight: 700;">${award.name}</div>
                        <div style="opacity: 0.5; margin-top: 0.25rem;">${award.issuer}</div>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${testimonials.length > 0 ? `
        <section id="testimonials">
            <h2 class="section-title" style="margin-bottom: 8vh;">Client<br>Dialogue</h2>
            <div class="testimonial-grid">
                ${testimonials.map(t => `
                <div class="skill-box">
                    <p style="font-size: 1.5rem; line-height: 1.4; margin-bottom: 3rem; font-weight: 300;">"${t.text}"</p>
                    <div style="display: flex; align-items: center; gap: 1.5rem;">
                        <div style="width: 40px; height: 1px; background: var(--accent);"></div>
                        <div>
                            <div style="font-weight: 700; text-transform: uppercase; font-size: 0.9rem;">${t.name}</div>
                            <div style="opacity: 0.4; font-size: 0.75rem; margin-top: 0.25rem;">${t.role} ${t.company ? `@ ${t.company}` : ''}</div>
                        </div>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${languages.length > 0 ? `
        <section id="languages">
            <h2 class="section-title" style="margin-bottom: 8vh;">Communication<br>Matrix</h2>
            <div style="display: flex; gap: 5rem; flex-wrap: wrap;">
                ${languages.map(lang => `
                <div>
                    <div style="font-size: 2.5rem; font-weight: 900; text-transform: uppercase;">${lang.name}</div>
                    <div style="font-size: 0.8rem; color: var(--accent); font-weight: 700; letter-spacing: 0.2em; margin-top: 0.5rem;">${lang.proficiency}</div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        <footer>
            <a href="mailto:${contactLinks.email || ''}" style="text-decoration: none; color: inherit;">
                <div class="cta-text">Start A Project</div>
            </a>
            <div class="copyright">&copy; ${new Date().getFullYear()} ${name || 'STUDIO'}</div>
        </footer>
    </div>
</body>
</html>
    `;
};
