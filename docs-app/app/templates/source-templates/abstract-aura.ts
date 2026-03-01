export const abstractAuraTemplate = (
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
    const accent = theme.accentColor || '#6366f1';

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
  Template: Abstract Aura
-->
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name || 'Portfolio'} | Abstract Aura</title>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;600;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --accent: ${accent};
            --bg: #030014;
            --text: #ffffff;
            --glass: rgba(255, 255, 255, 0.03);
            --glass-border: rgba(255, 255, 255, 0.08);
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
            font-family: 'Plus Jakarta Sans', sans-serif;
            background-color: var(--bg);
            color: var(--text);
            overflow-x: hidden;
            line-height: 1.6;
        }

        .aura-bg {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: -1;
            background: 
                radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.15) 0%, transparent 40%),
                radial-gradient(circle at 80% 80%, rgba(168, 85, 247, 0.15) 0%, transparent 40%),
                radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.1) 0%, transparent 50%);
            filter: blur(80px);
            animation: auraPulse 20s infinite alternate;
        }

        @keyframes auraPulse {
            0% { transform: scale(1) rotate(0deg); }
            100% { transform: scale(1.2) rotate(10deg); }
        }

        .container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }

        header {
            height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
        }

        .name-wrapper {
            position: relative;
            margin-bottom: 2rem;
        }

        .name {
            font-size: clamp(3rem, 10vw, 8rem);
            font-weight: 800;
            letter-spacing: -0.04em;
            background: linear-gradient(to bottom, #fff 30%, rgba(255,255,255,0.2));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .about {
            font-size: 1.25rem;
            max-width: 600px;
            opacity: 0.6;
            font-weight: 300;
        }

        section { padding: 100px 0; }

        .glass-card {
            background: var(--glass);
            backdrop-filter: blur(12px);
            border: 1px solid var(--glass-border);
            border-radius: 24px;
            padding: 3rem;
            transition: transform 0.3s ease, border-color 0.3s ease;
        }

        .glass-card:hover {
            border-color: rgba(255, 255, 255, 0.2);
            transform: translateY(-5px);
        }

        .section-title {
            font-size: 3rem;
            font-weight: 800;
            margin-bottom: 3rem;
            background: linear-gradient(45deg, #fff, var(--accent));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .projects-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
            gap: 2rem;
        }

        .project-card {
            overflow: hidden;
            padding: 0;
            display: flex;
            flex-direction: column;
        }

        .project-img {
            width: 100%;
            aspect-ratio: 16/10;
            object-fit: cover;
            border-bottom: 1px solid var(--glass-border);
        }

        .project-content { padding: 2.5rem; }

        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 1rem;
        }

        .skill-tag {
            background: var(--glass);
            border: 1px solid var(--glass-border);
            padding: 1rem;
            border-radius: 16px;
            text-align: center;
            font-weight: 600;
            font-size: 0.9rem;
        }

        .experience-item {
            position: relative;
            padding-left: 3rem;
            margin-bottom: 3rem;
            border-left: 1px solid var(--glass-border);
        }

        .experience-item::before {
            content: '';
            position: absolute;
            left: -5px;
            top: 0;
            width: 9px;
            height: 9px;
            background: var(--accent);
            border-radius: 50%;
            box-shadow: 0 0 15px var(--accent);
        }

        footer {
            padding: 100px 0;
            text-align: center;
            border-top: 1px solid var(--glass-border);
        }

        .social-links {
            display: flex;
            justify-content: center;
            gap: 2rem;
            margin-bottom: 3rem;
        }

        .social-link {
            font-size: 1.5rem;
            color: #fff;
            opacity: 0.5;
            transition: opacity 0.3s, transform 0.3s;
        }

        .social-link:hover {
            opacity: 1;
            transform: scale(1.2);
            color: var(--accent);
        }

        @media (max-width: 768px) {
            .projects-grid { grid-template-columns: 1fr; }
            .section-title { font-size: 2rem; }
            .glass-card { padding: 2rem; }
        }
    </style>
</head>
<body>
    <div class="aura-bg"></div>
    <div class="container">
        <header>
            <div class="name-wrapper">
                <h1 class="name">${name || 'Aura'}</h1>
            </div>
            <p class="about">${about || 'Crafting ethereal digital experiences at the intersection of Art and Technology.'}</p>
        </header>

        ${projects.length > 0 ? `
        <section id="projects">
            <h2 class="section-title">Creations</h2>
            <div class="projects-grid">
                ${projects.map(p => `
                <div class="glass-card project-card">
                    <img src="${p.image || `https://placehold.co/800x500/030014/fff?text=${encodeURIComponent(p.title)}`}" class="project-img" alt="${p.title}">
                    <div class="project-content">
                        <h3 style="font-size: 1.5rem; margin-bottom: 1rem;">${p.title}</h3>
                        <p style="opacity: 0.6; font-size: 0.9rem;">${p.description}</p>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${skills.length > 0 ? `
        <section id="skills">
            <h2 class="section-title">Manifest</h2>
            <div class="skills-grid">
                ${skills.map(s => `
                <div class="skill-tag">${s.name}</div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: start;" class="experience-education-grid">
            ${experience.length > 0 ? `
            <section id="experience">
                <h2 class="section-title">Journey</h2>
                ${experience.map(exp => `
                <div class="experience-item">
                    <div style="font-size: 0.8rem; opacity: 0.4; margin-bottom: 0.5rem; font-weight: 600;">${formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</div>
                    <h3 style="font-size: 1.25rem; font-weight: 700;">${exp.role}</h3>
                    <div style="color: var(--accent); font-weight: 600; font-size: 0.9rem;">${exp.company}</div>
                </div>
                `).join('')}
            </section>
            ` : ''}

            ${education.length > 0 ? `
            <section id="education">
                <h2 class="section-title">Origins</h2>
                ${education.map(edu => `
                <div class="experience-item">
                    <div style="font-size: 0.8rem; opacity: 0.4; margin-bottom: 0.5rem; font-weight: 600;">${edu.startDate.split('-')[0]} — ${edu.endDate?.split('-')[0] || 'NOW'}</div>
                    <h3 style="font-size: 1.25rem; font-weight: 700;">${edu.degree}</h3>
                    <div style="opacity: 0.6; font-size: 0.9rem;">${edu.institution}</div>
                </div>
                `).join('')}
            </section>
            ` : ''}
        </div>

        ${testimonials.length > 0 ? `
        <section id="testimonials">
            <h2 class="section-title">Resonance</h2>
            <div class="projects-grid">
                ${testimonials.map(t => `
                <div class="glass-card">
                    <p style="font-size: 1.1rem; font-style: italic; opacity: 0.8; margin-bottom: 2rem;">"${t.text}"</p>
                    <div>
                        <div style="font-weight: 700;">${t.name}</div>
                        <div style="font-size: 0.8rem; opacity: 0.4;">${t.role}</div>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${languages.length > 0 ? `
        <section id="languages" style="text-align: center;">
            <h2 class="section-title">Transmission</h2>
            <div style="display: flex; justify-content: center; gap: 3rem; flex-wrap: wrap;">
                ${languages.map(l => `
                <div class="glass-card" style="padding: 1.5rem 3rem; border-radius: 100px;">
                    <span style="font-weight: 800; letter-spacing: 0.1em;">${l.name.toUpperCase()}</span>
                    <span style="margin-left: 1rem; opacity: 0.4; font-size: 0.8rem;">${l.proficiency}</span>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        <footer>
            <div class="social-links">
                ${socialLinks.github ? `<a href="${socialLinks.github}" class="social-link">Github</a>` : ''}
                ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" class="social-link">LinkedIn</a>` : ''}
                ${socialLinks.twitter ? `<a href="${socialLinks.twitter}" class="social-link">Twitter</a>` : ''}
            </div>
            <a href="mailto:${contactLinks.email}" style="font-size: 2rem; font-weight: 800; color: #fff; text-decoration: none; border-bottom: 2px solid var(--accent);">
                ${contactLinks.email}
            </a>
            <p style="margin-top: 5rem; opacity: 0.2; font-size: 0.75rem;">&copy; ${new Date().getFullYear()} ${name}</p>
        </footer>
    </div>

    <style>
        @media (max-width: 900px) {
            .experience-education-grid { grid-template-columns: 1fr; gap: 0; }
        }
    </style>
</body>
</html>
    `;
};
