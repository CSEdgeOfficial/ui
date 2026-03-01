export const neoBrutalismTemplate = (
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
    const accent = theme.accentColor || '#ffdf00'; // Default to a vibrant yellow
    const bg = theme.bgColor || '#ffffff';
    const text = theme.textColor || '#000000';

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
  Template: Neo-Brutalism
-->
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name || 'Portfolio'} | Neo-Brutalism</title>
    <link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --bg: ${bg};
            --text: ${text};
            --accent: ${accent};
            --border: ${text === '#ffffff' ? '#ffffff' : '#000000'};
            --card-bg: ${bg === '#ffffff' ? '#ffffff' : 'rgba(255,255,255,0.05)'};
            --shadow: 6px 6px 0px var(--border);
            --shadow-hover: 10px 10px 0px var(--border);
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
            font-family: 'Public Sans', sans-serif;
            background-color: var(--bg);
            color: var(--text);
            line-height: 1.4;
            padding: 1rem;
        }

        .container {
            max-width: 1000px;
            margin: 0 auto;
        }

        .brutal-card {
            background: var(--card-bg);
            border: 4px solid var(--border);
            box-shadow: var(--shadow);
            padding: 1.5rem;
            margin-bottom: 2.5rem;
            transition: all 0.2s ease;
            overflow-wrap: break-word;
        }

        .brutal-card:hover {
            transform: translate(-3px, -3px);
            box-shadow: var(--shadow-hover);
        }

        .hero {
            display: grid;
            grid-template-columns: 1fr 280px;
            gap: 2rem;
            align-items: center;
        }

        .name-box {
            background: var(--accent);
            display: inline-block;
            padding: 0.5rem 1.5rem;
            border: 4px solid var(--border);
            transform: rotate(-1deg);
            margin-bottom: 1.5rem;
        }

        .name {
            font-size: clamp(2.5rem, 8vw, 4.5rem);
            font-weight: 900;
            text-transform: uppercase;
            color: #000000;
        }

        .about {
            font-size: clamp(1.1rem, 3vw, 1.4rem);
            font-weight: 700;
            margin-bottom: 2rem;
        }

        .profile-img {
            width: 100%;
            height: auto;
            aspect-ratio: 1;
            object-fit: cover;
            border: 4px solid var(--border);
            box-shadow: 10px 10px 0px var(--accent);
        }

        .section-title {
            font-size: clamp(2rem, 6vw, 3rem);
            font-weight: 900;
            text-transform: uppercase;
            margin-bottom: 2rem;
            color: var(--text);
            -webkit-text-stroke: 1.5px var(--border);
            paint-order: stroke fill;
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 1.5rem;
        }

        .skill-item {
            background: var(--card-bg);
            border: 3px solid var(--border);
            padding: 0.75rem 1rem;
            font-weight: 900;
            text-transform: uppercase;
            display: flex;
            align-items: center;
            gap: 0.75rem;
            font-size: 0.9rem;
        }

        .skill-item::before {
            content: "";
            width: 12px;
            height: 12px;
            background: var(--accent);
            border: 2px solid var(--border);
            flex-shrink: 0;
        }

        .project-card {
            padding: 0;
            overflow: hidden;
        }

        .project-img {
            width: 100%;
            height: 200px;
            object-fit: cover;
            border-bottom: 4px solid var(--border);
        }

        .project-content {
            padding: 1.25rem;
        }

        .project-title {
            font-size: 1.25rem;
            font-weight: 900;
            margin-bottom: 0.5rem;
        }

        .btn {
            background: var(--accent);
            border: 3px solid var(--border);
            padding: 0.6rem 1.25rem;
            font-weight: 900;
            text-transform: uppercase;
            text-decoration: none;
            color: #000000;
            display: inline-block;
            box-shadow: 4px 4px 0px var(--border);
            transition: 0.1s;
            font-size: 0.9rem;
        }

        .btn:active {
            transform: translate(2px, 2px);
            box-shadow: 2px 2px 0px var(--border);
        }

        .social-links {
            display: flex;
            gap: 0.75rem;
            flex-wrap: wrap;
        }

        .social-link {
            background: var(--card-bg);
            border: 3px solid var(--border);
            width: 50px;
            height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--text);
            font-size: 1.25rem;
            box-shadow: 4px 4px 0px var(--border);
            transition: 0.1s;
        }

        .social-link:hover {
            background: var(--accent);
            color: #000;
            transform: translate(-2px, -2px);
            box-shadow: 6px 6px 0px var(--border);
        }

        .exp-item {
            background: var(--card-bg);
            margin-bottom: 1.5rem;
        }

        .exp-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 1rem;
            gap: 1rem;
            flex-wrap: wrap;
        }

        .role-box {
            background: var(--border);
            color: var(--bg);
            padding: 0.25rem 0.75rem;
            font-weight: 700;
            font-size: 0.9rem;
        }

        @media (max-width: 768px) {
            body { padding: 1rem; }
            .hero { grid-template-columns: 1fr; gap: 1.5rem; }
            .name-box { margin-bottom: 1rem; width: 100%; text-align: center; }
            .name { text-align: center; }
            .about { text-align: center; }
            .profile-img { max-width: 250px; margin: 0 auto; display: block; }
            .social-links { justify-content: center; }
            .exp-header { flex-direction: column; gap: 0.5rem; }
            .grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>
    <div class="container">
        <header class="brutal-card hero">
            <div>
                <div class="name-box">
                    <h1 class="name">${name || 'User'}</h1>
                </div>
                <p class="about">${about || 'Product Designer & Developer'}</p>
                <div class="social-links">
                    ${socialLinks.github ? `<a href="${socialLinks.github}" target="_blank" class="social-link"><i class="fab fa-github"></i></a>` : ''}
                    ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" target="_blank" class="social-link"><i class="fab fa-linkedin"></i></a>` : ''}
                    ${socialLinks.twitter ? `<a href="${socialLinks.twitter}" target="_blank" class="social-link"><i class="fab fa-x-twitter"></i></a>` : ''}
                    ${socialLinks.instagram ? `<a href="${socialLinks.instagram}" target="_blank" class="social-link"><i class="fab fa-instagram"></i></a>` : ''}
                    ${socialLinks.website ? `<a href="${socialLinks.website}" target="_blank" class="social-link"><i class="fas fa-globe"></i></a>` : ''}
                    ${contactLinks.email ? `<a href="mailto:${contactLinks.email}" class="social-link"><i class="fas fa-envelope"></i></a>` : ''}
                </div>
            </div>
            <img src="${image || `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'User')}&background=random`}" class="profile-img" alt="${name}">
        </header>

        ${skills.length > 0 ? `
        <section>
            <h2 class="section-title">Capabilities</h2>
            <div class="grid">
                ${skills.map(s => `<div class="skill-item">${s.name}</div>`).join('')}
            </div>
        </section>
        ` : ''}

        ${projects.length > 0 ? `
        <section style="margin-top: 5rem;">
            <h2 class="section-title">The Output</h2>
            <div class="grid">
                ${projects.map(p => `
                <div class="brutal-card project-card">
                    <img src="${p.image || `https://placehold.co/600x400/000/fff/?text=${encodeURIComponent(p.title)}`}" class="project-img" alt="${p.title}">
                    <div class="project-content">
                        <h3 class="project-title">${p.title}</h3>
                        <p style="margin-bottom: 1.5rem; opacity: 0.8;">${p.description}</p>
                        ${p.url ? `<a href="${p.url}" target="_blank" class="btn">View Source</a>` : ''}
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${experience.length > 0 ? `
        <section style="margin-top: 5rem;">
            <h2 class="section-title">The Grind</h2>
            <div>
                ${experience.map(exp => `
                <div class="brutal-card exp-item">
                    <div class="exp-header">
                        <div>
                            <div class="role-box">${exp.role}</div>
                            <h3 style="margin-top: 0.5rem; font-weight: 900;">${exp.company}</h3>
                        </div>
                        <div style="font-weight: 700; background: var(--accent); padding: 0.25rem 0.5rem; border: 2px solid #000;">
                            ${formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}
                        </div>
                    </div>
                    <p>${exp.description || ''}</p>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${education.length > 0 ? `
        <section style="margin-top: 5rem;">
            <h2 class="section-title">The Knowledge</h2>
            <div>
                ${education.map(edu => `
                <div class="brutal-card exp-item">
                    <div class="exp-header">
                        <div>
                            <div class="role-box">${edu.degree}</div>
                            <h3 style="margin-top: 0.5rem; font-weight: 900;">${edu.institution}</h3>
                            <p style="font-weight: 700; margin-top: 0.25rem;">${edu.field} ${edu.gpa ? `&bull; GPA: ${edu.gpa}` : ''}</p>
                        </div>
                        <div style="font-weight: 700; background: var(--accent); padding: 0.25rem 0.5rem; border: 2px solid #000;">
                            ${formatDateRange(edu.startDate, edu.endDate)}
                        </div>
                    </div>
                    <p>${edu.description || ''}</p>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${certifications.length > 0 ? `
        <section style="margin-top: 5rem;">
            <h2 class="section-title">The Proof</h2>
            <div class="grid">
                ${certifications.map(cert => `
                <div class="brutal-card project-card" style="padding: 1.5rem;">
                    <div style="font-size: 0.8rem; font-weight: 900; text-transform: uppercase; margin-bottom: 0.5rem; color: var(--accent); -webkit-text-stroke: 1px var(--border);">${formatDate(cert.date)}</div>
                    <h3 class="project-title">${cert.name}</h3>
                    <p style="font-weight: 700; margin-bottom: 1.5rem;">${cert.issuer}</p>
                    ${cert.url ? `<a href="${cert.url}" target="_blank" class="btn">Verify</a>` : ''}
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${awards.length > 0 ? `
        <section style="margin-top: 5rem;">
            <h2 class="section-title">The Glory</h2>
            <div class="grid">
                ${awards.map(award => `
                <div class="brutal-card project-card" style="padding: 1.5rem;">
                    <div style="font-size: 0.8rem; font-weight: 900; text-transform: uppercase; margin-bottom: 0.5rem; color: var(--accent); -webkit-text-stroke: 1px var(--border);">${new Date(award.date).getFullYear()}</div>
                    <h3 class="project-title">${award.name}</h3>
                    <p style="font-weight: 700; margin-bottom: 1rem;">${award.issuer}</p>
                    ${award.description ? `<p style="font-size: 0.8rem; line-height: 1.4;">${award.description}</p>` : ''}
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${testimonials.length > 0 ? `
        <section style="margin-top: 5rem;">
            <h2 class="section-title">The Cred</h2>
            <div class="experience-list">
                ${testimonials.map(t => `
                <div class="brutal-card" style="padding: 2rem;">
                    <div style="font-size: 1.4rem; font-weight: 900; line-height: 1.3; margin-bottom: 2rem; text-transform: uppercase; letter-spacing: -1px;">"${t.text}"</div>
                    <div>
                        <div style="font-weight: 900; text-transform: uppercase; background: var(--accent); color: #000; display: inline-block; padding: 2px 10px; border: 2px solid #000;">${t.name}</div>
                        <div style="font-weight: 700; font-size: 0.9rem; margin-top: 0.5rem;">${t.role} ${t.company ? `@ ${t.company}` : ''}</div>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${languages.length > 0 ? `
        <section style="margin-top: 5rem;">
            <h2 class="section-title">The Reach</h2>
            <div class="skills-list">
                ${languages.map(lang => `
                <div class="brutal-card" style="padding: 1rem; text-align: center;">
                    <h3 class="project-title" style="margin-bottom: 0.5rem;">${lang.name}</h3>
                    <div style="font-weight: 900; text-transform: uppercase; background: #000; color: #fff; padding: 0.25rem 0.5rem; font-size: 0.7rem; display: inline-block;">${lang.proficiency}</div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        <footer style="margin-top: 5rem; text-align: center; font-weight: 900; text-transform: uppercase; padding-bottom: 3rem;">
            <p>&copy; ${new Date().getFullYear()} ${name}</p>
        </footer>
    </div>
</body>
</html>
    `;
};
