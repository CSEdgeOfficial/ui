export const midnightLuxuryTemplate = (
    name: string,
    about: string,
    image: string | null,
    aboutImage: string | null,
    projects: { title: string; description: string; url?: string; image?: string; tags?: string[] }[] = [],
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
    const accent = '#D4AF37'; // Gold
    const bg = '#0A0A0A';
    const cardBg = '#141414';
    const text = '#FFFFFF';
    const textMuted = 'rgba(255, 255, 255, 0.6)';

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
        if (current) return `${s} — Present`;
        const e = formatDate(end);
        return e ? `${s} — ${e}` : s;
    };

    return `
<!DOCTYPE html>
<!--
  Generated with CSEdge Portfolio Builder
  https://csedge.co
  Author: CSEdge - Empowering Developers Worldwide
  Template: Midnight Luxury
-->
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name || 'Portfolio'} | Midnight Luxury</title>
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Inter:wght@300;400;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --bg: ${bg};
            --card: ${cardBg};
            --accent: ${accent};
            --text: ${text};
            --text-muted: ${textMuted};
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            background-color: var(--bg);
            color: var(--text);
            font-family: 'Inter', sans-serif;
            line-height: 1.6;
            overflow-x: hidden;
        }

        .serif { font-family: 'Cinzel', serif; }
        .container { max-width: 1100px; margin: 0 auto; padding: 0 2rem; }

        header {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            border-bottom: 1px solid rgba(212, 175, 55, 0.2);
            padding: 4rem 0;
        }

        .profile-img {
            width: 180px;
            height: 180px;
            border-radius: 50%;
            object-fit: cover;
            border: 2px solid var(--accent);
            margin-bottom: 2rem;
            padding: 5px;
            box-shadow: 0 0 30px rgba(212, 175, 55, 0.2);
        }

        .name {
            font-size: 4rem;
            letter-spacing: 0.2em;
            margin-bottom: 1rem;
            color: var(--accent);
            text-transform: uppercase;
        }

        .tagline {
            font-size: 1.2rem;
            text-transform: uppercase;
            letter-spacing: 0.5em;
            opacity: 0.7;
            max-width: 800px;
            margin-bottom: 3rem;
        }

        .social-links {
            display: flex;
            gap: 2rem;
            margin-top: 1rem;
        }

        .social-link {
            color: var(--text);
            text-decoration: none;
            font-size: 1.25rem;
            transition: 0.3s;
            opacity: 0.6;
        }

        .social-link:hover {
            color: var(--accent);
            opacity: 1;
            transform: translateY(-3px);
        }

        section { padding: 8rem 0; }
        
        .section-title {
            font-size: 2.5rem;
            text-align: center;
            margin-bottom: 4rem;
            letter-spacing: 0.15em;
            position: relative;
            text-transform: uppercase;
        }

        .section-title::after {
            content: '';
            display: block;
            width: 50px;
            height: 2px;
            background: var(--accent);
            margin: 1rem auto;
        }

        .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 3rem; }

        .luxury-card {
            background: var(--card);
            border: 1px solid rgba(212, 175, 55, 0.1);
            padding: 2.5rem;
            position: relative;
            transition: 0.4s;
        }

        .luxury-card:hover {
            border-color: var(--accent);
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }

        .project-img {
            width: 100%;
            height: 250px;
            object-fit: cover;
            margin-bottom: 1.5rem;
            border: 1px solid rgba(212, 175, 55, 0.2);
        }

        .skills-container {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 1.5rem;
        }

        .skill-badge {
            padding: 0.75rem 1.5rem;
            background: var(--card);
            border: 1px solid rgba(212, 175, 55, 0.2);
            color: var(--accent);
            font-family: 'Cinzel', serif;
            font-weight: 700;
            letter-spacing: 0.1em;
            transition: 0.3s;
        }

        .skill-badge:hover {
            background: var(--accent);
            color: var(--bg);
            border-color: var(--accent);
        }

        .testimonial-text {
            font-style: italic;
            font-size: 1.1rem;
            margin-bottom: 2rem;
            opacity: 0.9;
            line-height: 1.8;
        }

        .luxury-badge {
            display: inline-block;
            padding: 0.5rem 1rem;
            border: 1px solid var(--accent);
            color: var(--accent);
            font-size: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            margin-bottom: 1rem;
        }

        .awards-list {
            display: flex;
            flex-direction: column;
            gap: 2rem;
        }

        .award-item {
            display: grid;
            grid-template-columns: 150px 1fr;
            align-items: center;
        }

        .award-date {
            color: var(--accent);
            font-weight: 700;
            font-size: 0.9rem;
        }

        .btn {
            display: inline-block;
            padding: 1rem 2rem;
            background: transparent;
            border: 1px solid var(--accent);
            color: var(--accent);
            text-decoration: none;
            font-family: 'Cinzel', serif;
            letter-spacing: 0.2em;
            text-transform: uppercase;
            font-size: 0.8rem;
            transition: 0.3s;
            margin-top: 1.5rem;
        }

        .btn:hover {
            background: var(--accent);
            color: var(--bg);
        }

        footer {
            padding: 6rem 0;
            text-align: center;
            border-top: 1px solid rgba(212, 175, 55, 0.1);
            opacity: 0.5;
            font-size: 0.8rem;
            letter-spacing: 0.2rem;
            text-transform: uppercase;
        }

        @media (max-width: 768px) {
            .name { font-size: 2.5rem; }
            .grid { grid-template-columns: 1fr; }
            .award-item { grid-template-columns: 1fr; gap: 0.5rem; }
            header { padding: 4rem 1rem; }
        }
    </style>
</head>
<body>
    <header>
        <img src="${image || `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'User')}&background=0A0A0A&color=D4AF37`}" class="profile-img" alt="${name}">
        <h1 class="name serif">${name || 'ELEGANCE'}</h1>
        <p class="tagline">${about || 'DISTINGUISHED PROFESSIONAL & STRATEGIC VISIONARY'}</p>
        <div class="social-links">
            ${socialLinks.github ? `<a href="${socialLinks.github}" class="social-link" target="_blank"><i class="fab fa-github"></i></a>` : ''}
            ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" class="social-link" target="_blank"><i class="fab fa-linkedin"></i></a>` : ''}
            ${socialLinks.twitter ? `<a href="${socialLinks.twitter}" class="social-link" target="_blank"><i class="fab fa-twitter"></i></a>` : ''}
            ${contactLinks.email ? `<a href="mailto:${contactLinks.email}" class="social-link"><i class="fas fa-envelope"></i></a>` : ''}
        </div>
    </header>

    <div class="container">
        ${skills.length > 0 ? `
        <section>
            <h2 class="section-title serif">The Expertise</h2>
            <div class="skills-container">
                ${skills.map(s => `<div class="skill-badge">${s.name}</div>`).join('')}
            </div>
        </section>
        ` : ''}

        ${projects.length > 0 ? `
        <section>
            <h2 class="section-title serif">Curated Works</h2>
            <div class="grid">
                ${projects.map(p => `
                <div class="luxury-card">
                    ${p.image ? `<img src="${p.image}" class="project-img" alt="${p.title}">` : ''}
                    <h3 class="serif" style="font-size: 1.5rem; margin-bottom: 1rem;">${p.title}</h3>
                    <p style="opacity: 0.7; font-size: 0.95rem; margin-bottom: 1.5rem;">${p.description}</p>
                    ${p.url ? `<a href="${p.url}" target="_blank" class="btn">View Project</a>` : ''}
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${experience.length > 0 ? `
        <section>
            <h2 class="section-title serif">The Legacy</h2>
            <div class="grid">
                ${experience.map(exp => `
                <div class="luxury-card">
                    <div class="luxury-badge">${exp.company}</div>
                    <h3 class="serif" style="font-size: 1.5rem; margin-bottom: 0.5rem;">${exp.role}</h3>
                    <p style="font-size: 0.8rem; color: var(--accent); margin-bottom: 1.5rem; font-weight: 600;">${formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</p>
                    <p style="opacity: 0.7; font-size: 0.95rem;">${exp.description || ''}</p>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${education.length > 0 ? `
        <section>
            <h2 class="section-title serif">Scholastic Form</h2>
            <div class="experience-list" style="display: flex; flex-direction: column; gap: 3rem;">
                ${education.map(edu => `
                <div class="luxury-card" style="display: grid; grid-template-columns: 1fr auto; gap: 2rem; align-items: start;">
                    <div>
                        <div class="luxury-badge">${edu.institution}</div>
                        <h3 class="serif" style="font-size: 1.75rem; margin-bottom: 0.5rem;">${edu.degree}</h3>
                        <p style="color: var(--accent); font-weight: 600; font-size: 0.9rem; margin-bottom: 1.5rem;">${edu.field} ${edu.gpa ? `&bull; GPA: ${edu.gpa}` : ''}</p>
                        <p style="opacity: 0.7;">${edu.description || ''}</p>
                    </div>
                    <div class="serif" style="color: var(--accent); font-weight: 700; opacity: 0.5;">
                        ${formatDateRange(edu.startDate, edu.endDate)}
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${awards.length > 0 ? `
        <section>
            <h2 class="section-title serif">Distinctions</h2>
            <div class="luxury-card awards-list">
                ${awards.map(award => `
                <div class="award-item">
                    <div class="award-date serif">${formatDate(award.date)}</div>
                    <div>
                        <h4 class="serif" style="font-size: 1.2rem; color: var(--text);">${award.name}</h4>
                        <p style="opacity: 0.6; font-size: 0.9rem;">${award.issuer}</p>
                        ${award.description ? `<p style="opacity: 0.5; font-size: 0.85rem; margin-top: 0.5rem;">${award.description}</p>` : ''}
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${certifications.length > 0 ? `
        <section>
            <h2 class="section-title serif">Credentials</h2>
            <div class="grid">
                ${certifications.map(cert => `
                <div class="luxury-card">
                    <div class="serif" style="color: var(--accent); font-weight: 700; font-size: 0.8rem; margin-bottom: 1rem;">${formatDate(cert.date)}</div>
                    <h3 class="serif" style="font-size: 1.25rem; margin-bottom: 0.5rem;">${cert.name}</h3>
                    <p style="opacity: 0.6; font-size: 0.9rem; margin-bottom: 1.5rem;">${cert.issuer}</p>
                    ${cert.url ? `<a href="${cert.url}" target="_blank" class="btn" style="padding: 0.5rem 1rem; font-size: 0.7rem;">Verify</a>` : ''}
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${testimonials.length > 0 ? `
        <section>
            <h2 class="section-title serif">Testimonials</h2>
            <div class="grid">
                ${testimonials.map(t => `
                <div class="luxury-card">
                    <p class="testimonial-text">"${t.text}"</p>
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <div style="width: 3rem; height: 3rem; border: 1px solid var(--accent); display: flex; align-items: center; justify-content: center; font-family: 'Cinzel', serif; color: var(--accent); font-weight: 700;">
                            ${t.name.charAt(0)}
                        </div>
                        <div>
                            <p class="serif" style="font-weight: 700;">${t.name}</p>
                            <p style="font-size: 0.8rem; opacity: 0.6; text-transform: uppercase; letter-spacing: 0.1em;">${t.role} ${t.company ? `&bull; ${t.company}` : ''}</p>
                        </div>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${languages.length > 0 ? `
        <section style="text-align: center;">
            <h2 class="section-title serif">The Lingua</h2>
            <div style="display: flex; justify-content: center; gap: 4rem; flex-wrap: wrap;">
                ${languages.map(lang => `
                <div>
                  <p class="serif" style="font-size: 1.5rem; color: var(--accent); margin-bottom: 0.25rem;">${lang.name}</p>
                  <p style="font-size: 0.8rem; opacity: 0.5; text-transform: uppercase; letter-spacing: 0.2em;">${lang.proficiency}</p>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        <footer>
            &copy; ${new Date().getFullYear()} ${name} &bull; MAGNATE SERIES &bull; CSEDGE PORTFOLIO
        </footer>
    </div>
</body>
</html>
    `;
};
