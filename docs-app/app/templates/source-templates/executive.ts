export const executiveTemplate = (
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
    const accent = theme.accentColor || '#1a1a1a';
    const bg = theme.bgColor || '#ffffff';
    const text = theme.textColor || '#1a1a1a';

    const formatDate = (dateStr?: string) => {
        if (!dateStr) return "";
        try {
            const date = new Date(dateStr);
            if (isNaN(date.getTime())) return dateStr;
            return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(date);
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
  Template: The Executive
-->
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name || 'Portfolio'} | The Executive</title>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --bg: ${bg};
            --text: ${text};
            --accent: ${accent};
            --muted: rgba(0, 0, 0, 0.05);
            --border: rgba(0, 0, 0, 0.1);
        }
        
        ${bg === '#ffffff' ? '' : `
        :root {
            --muted: rgba(255, 255, 255, 0.05);
            --border: rgba(255, 255, 255, 0.1);
        }
        `}

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
            font-family: 'Inter', sans-serif;
            background-color: var(--bg);
            color: var(--text);
            line-height: 1.7;
            padding: 0;
            overflow-x: hidden;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 2rem;
        }

        header {
            min-height: 100vh;
            display: flex;
            align-items: center;
            border-bottom: 1px solid var(--border);
        }

        .hero-content {
            display: grid;
            grid-template-columns: 1fr 400px;
            gap: 4rem;
            align-items: center;
            width: 100%;
        }

        .serif { font-family: 'Playfair Display', serif; }

        .name {
            font-size: clamp(3rem, 10vw, 6rem);
            font-weight: 900;
            line-height: 1.1;
            margin-bottom: 2rem;
        }

        .about {
            font-size: 1.25rem;
            opacity: 0.8;
            max-width: 600px;
            margin-bottom: 3rem;
        }

        .profile-img {
            width: 100%;
            height: 550px;
            object-fit: cover;
            filter: grayscale(100%);
            transition: filter 0.5s ease;
        }

        .profile-img:hover { filter: grayscale(0%); }

        section { padding: 8rem 0; }

        .section-label {
            text-transform: uppercase;
            letter-spacing: 0.2em;
            font-size: 0.8rem;
            font-weight: 700;
            margin-bottom: 4rem;
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .section-label::after {
            content: "";
            height: 1px;
            flex: 1;
            background: var(--border);
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 4rem;
        }

        .project-card {
            text-decoration: none;
            color: inherit;
        }

        .project-img-wrapper {
            overflow: hidden;
            background: var(--muted);
            margin-bottom: 1.5rem;
            aspect-ratio: 16/10;
        }

        .project-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .project-card:hover .project-img {
            transform: scale(1.05);
        }

        .project-title {
            font-size: 1.75rem;
            margin-bottom: 0.5rem;
        }

        .project-desc {
            opacity: 0.6;
            font-size: 1rem;
        }

        .skills-list {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem;
        }

        .skill-item h4 {
            font-size: 1.25rem;
            margin-bottom: 0.5rem;
        }

        .exp-item {
            display: grid;
            grid-template-columns: 300px 1fr;
            gap: 4rem;
            margin-bottom: 4rem;
        }

        .exp-date {
            font-weight: 600;
            opacity: 0.5;
            font-size: 0.9rem;
        }

        .exp-role {
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 1rem;
        }

        .social-links {
            display: flex;
            gap: 2rem;
        }

        .social-link {
            text-decoration: none;
            color: inherit;
            font-weight: 600;
            transition: opacity 0.3s;
        }

        .social-link:hover { opacity: 0.5; }

        footer {
            padding: 4rem 0;
            border-top: 1px solid var(--border);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        @media (max-width: 992px) {
            .hero-content { grid-template-columns: 1fr; gap: 2rem; }
            .profile-img { height: 400px; }
            .grid, .skills-list, .exp-item { grid-template-columns: 1fr; gap: 2rem; }
            section { padding: 4rem 0; }
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <div class="hero-content">
                <div>
                    <h1 class="name serif">${name || 'Evelyn Sterling'}</h1>
                    <p class="about">${about || 'Strategic Design Director specializing in brand identity and digital narratives for global institutional partners.'}</p>
                    <div class="social-links">
                        ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" class="social-link">LinkedIn</a>` : ''}
                        ${socialLinks.twitter ? `<a href="${socialLinks.twitter}" class="social-link">Twitter</a>` : ''}
                        ${socialLinks.github ? `<a href="${socialLinks.github}" class="social-link">GitHub</a>` : ''}
                        ${contactLinks.email ? `<a href="mailto:${contactLinks.email}" class="social-link">Email</a>` : ''}
                    </div>
                </div>
                <img src="${image || 'https://placehold.co/800x1100/1a1a1a/ffffff?text=Portrait'}" class="profile-img" alt="${name}">
            </div>
        </header>

        ${projects.length > 0 ? `
        <section>
            <div class="section-label">Selected Works</div>
            <div class="grid">
                ${projects.map(p => `
                <a href="${p.url || '#'}" target="_blank" class="project-card">
                    <div class="project-img-wrapper">
                        <img src="${p.image || `https://placehold.co/800x500/1a1a1a/ffffff?text=${encodeURIComponent(p.title)}`}" class="project-img" alt="${p.title}">
                    </div>
                    <h3 class="project-title serif">${p.title}</h3>
                    <p class="project-desc">${p.description}</p>
                </a>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${experience.length > 0 ? `
        <section>
            <div class="section-label">Trajectory</div>
            <div class="experience-list">
                ${experience.map(exp => `
                <div class="exp-item">
                    <div class="exp-date">${formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</div>
                    <div>
                        <h3 class="exp-role serif">${exp.role}</h3>
                        <p style="text-transform: uppercase; letter-spacing: 0.1em; font-weight: 700; margin-bottom: 1.5rem;">${exp.company}</p>
                        <p class="project-desc">${exp.description || ''}</p>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${awards.length > 0 ? `
        <section>
            <div class="section-label">Honors</div>
            <div class="experience-list">
                ${awards.map(award => `
                <div class="exp-item">
                    <div class="exp-date">${new Date(award.date).getFullYear()}</div>
                    <div>
                        <h3 class="exp-role serif">${award.name}</h3>
                        <p style="text-transform: uppercase; letter-spacing: 0.1em; font-weight: 700; margin-bottom: 1rem;">${award.issuer}</p>
                        ${award.description ? `<p class="project-desc">${award.description}</p>` : ''}
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${testimonials.length > 0 ? `
        <section>
            <div class="section-label">Endorsements</div>
            <div class="grid">
                ${testimonials.map(t => `
                <div class="project-card">
                    <div style="font-style: italic; margin-bottom: 2rem; font-size: 1.1rem; line-height: 1.6; opacity: 0.8;">"${t.text}"</div>
                    <div>
                        <h3 class="serif" style="font-size: 0.9rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em;">${t.name}</h3>
                        <p style="font-size: 0.75rem; opacity: 0.5; text-transform: uppercase;">${t.role} ${t.company ? `| ${t.company}` : ''}</p>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${languages.length > 0 ? `
        <section>
            <div class="section-label">Global Identity</div>
            <div class="skills-list">
                ${languages.map(lang => `
                <div class="skill-item">
                    <h4 class="serif">${lang.name}</h4>
                    <p class="project-desc">${lang.proficiency}</p>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${education.length > 0 ? `
        <section>
            <div class="section-label">Scholastic Foundations</div>
            <div class="experience-list">
                ${education.map(edu => `
                <div class="exp-item">
                    <div class="exp-date">${formatDateRange(edu.startDate, edu.endDate)}</div>
                    <div>
                        <h3 class="exp-role serif">${edu.degree}</h3>
                        <p style="text-transform: uppercase; letter-spacing: 0.1em; font-weight: 700; margin-bottom: 1.5rem;">${edu.institution} &bull; ${edu.field} ${edu.gpa ? `&bull; GPA: ${edu.gpa}` : ''}</p>
                        <p class="project-desc">${edu.description || ''}</p>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${certifications.length > 0 ? `
        <section>
            <div class="section-label">Professional Endorsements</div>
            <div class="grid">
                ${certifications.map(cert => `
                <div class="project-card">
                    <div style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; opacity: 0.5; margin-bottom: 0.5rem;">${formatDate(cert.date)}</div>
                    <h3 class="project-title serif">${cert.name}</h3>
                    <p class="project-desc" style="margin-bottom: 1.5rem;">Issued by ${cert.issuer}</p>
                    ${cert.url ? `<a href="${cert.url}" target="_blank" class="social-link" style="font-size: 0.8rem; display: inline-flex; align-items: center; gap: 0.5rem;">Verification <i class="fas fa-arrow-right" style="font-size: 0.7rem;"></i></a>` : ''}
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${skills.length > 0 ? `
        <section>
            <div class="section-label">Expertise</div>
            <div class="skills-list">
                ${skills.map(s => `
                <div class="skill-item">
                    <h4 class="serif">${s.name}</h4>
                    <p class="project-desc">${s.level || 'Expert'}</p>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        <footer>
            <div class="serif" style="font-weight: 700; font-size: 1.5rem;">${name}</div>
            <div style="font-size: 0.8rem; opacity: 0.4;">&copy; ${new Date().getFullYear()}</div>
        </footer>
    </div>
</body>
</html>
    `;
};
