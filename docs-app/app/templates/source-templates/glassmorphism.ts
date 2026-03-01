export const glassmorphismTemplate = (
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
    const accent = theme.accentColor || '#6366f1';
    const bg = theme.bgColor || '#050505';
    const text = theme.textColor || '#ffffff';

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
  Template: Glassmorphism Pro
-->
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name || 'Portfolio'} | Glassmorphism Pro</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --bg: ${bg};
            --text: ${text};
            --accent: ${accent};
            --glass: rgba(255, 255, 255, 0.03);
            --glass-border: rgba(255, 255, 255, 0.08);
            --glass-blur: blur(20px);
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
            font-family: 'Inter', sans-serif;
            background-color: var(--bg);
            color: var(--text);
            line-height: 1.6;
            overflow-x: hidden;
            background-image: 
                radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.15) 0px, transparent 50%),
                radial-gradient(at 100% 0%, rgba(168, 85, 247, 0.15) 0px, transparent 50%);
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
        }

        .glass-card {
            background: var(--glass);
            backdrop-filter: var(--glass-blur);
            -webkit-backdrop-filter: var(--glass-blur);
            border: 1px solid var(--glass-border);
            border-radius: 24px;
            padding: 2rem;
            margin-bottom: 2rem;
            transition: transform 0.3s ease, border-color 0.3s ease;
        }

        .hero {
            min-height: 80vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            animation: fadeIn 1s ease-out;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .profile-img {
            width: 150px;
            height: 150px;
            border-radius: 50%;
            object-fit: cover;
            border: 4px solid var(--glass-border);
            margin-bottom: 2rem;
            box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        }

        .name {
            font-size: 4rem;
            font-weight: 800;
            letter-spacing: -0.04em;
            margin-bottom: 1rem;
            background: linear-gradient(to right, #fff, rgba(255,255,255,0.5));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .about {
            font-size: 1.25rem;
            max-width: 700px;
            color: rgba(255,255,255,0.6);
            margin-bottom: 3rem;
        }

        .section-title {
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 2.5rem;
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .section-title::after {
            content: "";
            height: 1px;
            flex: 1;
            background: linear-gradient(to right, var(--glass-border), transparent);
        }

        .skills-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 1rem;
        }

        .skill-tag {
            background: var(--glass);
            border: 1px solid var(--glass-border);
            padding: 0.75rem 1.5rem;
            border-radius: 100px;
            font-weight: 500;
            font-size: 0.9rem;
            transition: 0.3s;
        }

        .skill-tag:hover {
            border-color: var(--accent);
            background: rgba(255,255,255,0.05);
            transform: translateY(-2px);
        }

        .projects-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
            gap: 2rem;
        }

        .project-card {
            padding: 0;
            overflow: hidden;
        }

        .project-img {
            width: 100%;
            height: 200px;
            object-fit: cover;
            border-bottom: 1px solid var(--glass-border);
        }

        .project-info {
            padding: 1.5rem;
        }

        .project-title {
            font-size: 1.25rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
        }

        .project-desc {
            font-size: 0.95rem;
            opacity: 0.6;
            margin-bottom: 1.5rem;
        }

        .exp-item {
            display: flex;
            gap: 2rem;
            margin-bottom: 2rem;
        }

        .exp-date {
            min-width: 150px;
            font-size: 0.9rem;
            opacity: 0.5;
            font-weight: 500;
            padding-top: 0.25rem;
        }

        .exp-content h3 { font-size: 1.25rem; margin-bottom: 0.25rem; }
        .exp-content p { opacity: 0.6; font-size: 0.95rem; }

        .social-links {
            display: flex;
            gap: 1.5rem;
            margin-top: 2rem;
        }

        .social-icon {
            width: 50px;
            height: 50px;
            border-radius: 15px;
            background: var(--glass);
            border: 1px solid var(--glass-border);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            text-decoration: none;
            font-size: 1.25rem;
            transition: 0.3s;
        }

        .social-icon:hover {
            transform: translateY(-5px);
            border-color: var(--accent);
            box-shadow: 0 10px 20px rgba(0,0,0,0.2);
        }

        @media (max-width: 768px) {
            .name { font-size: 2.5rem; }
            .exp-item { flex-direction: column; gap: 0.5rem; }
            .exp-date { min-width: auto; }
            .projects-grid { grid-template-columns: 1fr; }
        }

        .accent-glow {
            position: fixed;
            width: 400px;
            height: 400px;
            border-radius: 50%;
            background: radial-gradient(circle, var(--accent) 0%, transparent 70%);
            opacity: 0.1;
            filter: blur(50px);
            pointer-events: none;
            z-index: -1;
        }
    </style>
</head>
<body>
    <div class="accent-glow" style="top: -100px; right: -100px;"></div>
    <div class="accent-glow" style="bottom: -100px; left: -100px;"></div>

    <div class="container">
        <section class="hero">
            <img src="${image || `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'User')}&background=random`}" class="profile-img" alt="${name}">
            <h1 class="name">${name || 'Your Name'}</h1>
            <p class="about">${about || 'Crafting digital experiences with precision and passion.'}</p>
            <div class="social-links">
                ${socialLinks.github ? `<a href="${socialLinks.github}" target="_blank" class="social-icon"><i class="fab fa-github"></i></a>` : ''}
                ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" target="_blank" class="social-icon"><i class="fab fa-linkedin"></i></a>` : ''}
                ${socialLinks.twitter ? `<a href="${socialLinks.twitter}" target="_blank" class="social-icon"><i class="fab fa-x-twitter"></i></a>` : ''}
                ${socialLinks.instagram ? `<a href="${socialLinks.instagram}" target="_blank" class="social-icon"><i class="fab fa-instagram"></i></a>` : ''}
                ${socialLinks.website ? `<a href="${socialLinks.website}" target="_blank" class="social-icon"><i class="fas fa-globe"></i></a>` : ''}
                ${contactLinks.email ? `<a href="mailto:${contactLinks.email}" class="social-icon"><i class="fas fa-envelope"></i></a>` : ''}
            </div>
        </section>

        ${skills.length > 0 ? `
        <section>
            <h2 class="section-title">Expertise</h2>
            <div class="skills-grid">
                ${skills.map(s => `<div class="skill-tag">${s.name}</div>`).join('')}
            </div>
        </section>
        ` : ''}

        ${projects.length > 0 ? `
        <section style="margin-top: 5rem;">
            <h2 class="section-title">Selected Work</h2>
            <div class="projects-grid">
                ${projects.map(p => `
                <div class="glass-card project-card">
                    <img src="${p.image || `https://placehold.co/600x400/${theme.bgColor.replace('#', '')}/${theme.textColor.replace('#', '')}/?text=${encodeURIComponent(p.title)}`}" class="project-img" alt="${p.title}">
                    <div class="project-info">
                        <h3 class="project-title">${p.title}</h3>
                        <p class="project-desc">${p.description}</p>
                        ${p.url ? `<a href="${p.url}" target="_blank" class="skill-tag" style="text-decoration: none; display: inline-block;">View Project <i class="fas fa-arrow-right" style="font-size: 0.8rem; margin-left: 0.5rem;"></i></a>` : ''}
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${experience.length > 0 ? `
        <section style="margin-top: 5rem;">
            <h2 class="section-title">Experience</h2>
            <div class="experience-list">
                ${experience.map(exp => `
                <div class="glass-card exp-item">
                    <div class="exp-date">${formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</div>
                    <div class="exp-content">
                        <h3>${exp.role}</h3>
                        <p style="color: var(--accent); font-weight: 600; margin-bottom: 0.5rem;">${exp.company}</p>
                        <p>${exp.description || ''}</p>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${education.length > 0 ? `
        <section style="margin-top: 5rem;">
            <h2 class="section-title">Academic Path</h2>
            <div class="experience-list">
                ${education.map(edu => `
                <div class="glass-card exp-item">
                    <div class="exp-date">${formatDateRange(edu.startDate, edu.endDate)}</div>
                    <div class="exp-content">
                        <h3>${edu.degree}</h3>
                        <p style="color: var(--accent); font-weight: 600; margin-bottom: 0.5rem;">${edu.institution} &bull; ${edu.field}</p>
                        ${edu.gpa ? `<p style="font-size: 0.9rem; margin-bottom: 0.5rem;">GPA: ${edu.gpa}</p>` : ''}
                        <p>${edu.description || ''}</p>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${certifications.length > 0 ? `
        <section style="margin-top: 5rem;">
            <h2 class="section-title">Badges & Honors</h2>
            <div class="projects-grid">
                ${certifications.map(cert => `
                <div class="glass-card project-info" style="padding: 2rem;">
                    <div style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--accent); margin-bottom: 0.5rem;">${formatDate(cert.date)}</div>
                    <h3 class="project-title">${cert.name}</h3>
                    <p class="project-desc">${cert.issuer}</p>
                    ${cert.url ? `<a href="${cert.url}" target="_blank" class="skill-tag" style="text-decoration: none; display: inline-block;">View Certificate</a>` : ''}
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${awards.length > 0 ? `
        <section style="margin-top: 5rem;">
            <h2 class="section-title">Career Milestones</h2>
            <div class="projects-grid">
                ${awards.map(award => `
                <div class="glass-card project-info" style="padding: 2rem;">
                    <div style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--accent); margin-bottom: 0.5rem;">${new Date(award.date).getFullYear()}</div>
                    <h3 class="project-title">${award.name}</h3>
                    <p class="project-desc">${award.issuer}</p>
                    ${award.description ? `<p class="project-desc" style="font-size: 0.85rem; margin-top: 1rem; opacity: 0.6;">${award.description}</p>` : ''}
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${testimonials.length > 0 ? `
        <section style="margin-top: 5rem;">
            <h2 class="section-title">Peer Recognition</h2>
            <div class="experience-list">
                ${testimonials.map(t => `
                <div class="glass-card" style="padding: 2.5rem; margin-bottom: 2rem;">
                    <div style="font-style: italic; font-size: 1.15rem; line-height: 1.7; margin-bottom: 2rem; position: relative; opacity: 0.9;">
                        "${t.text}"
                    </div>
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <div style="width: 2.5rem; height: 2.5rem; background: var(--accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.8rem; color: #fff;">
                            ${t.name.charAt(0)}
                        </div>
                        <div>
                            <div style="font-weight: 700; font-size: 1rem;">${t.name}</div>
                            <div style="font-size: 0.8rem; opacity: 0.5; text-transform: uppercase; letter-spacing: 0.05em;">${t.role} ${t.company ? `@ ${t.company}` : ''}</div>
                        </div>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${languages.length > 0 ? `
        <section style="margin-top: 5rem;">
            <h2 class="section-title">Global Reach</h2>
            <div class="skills-grid">
                ${languages.map(lang => `
                <div class="glass-btn" style="text-align: center; padding: 1.5rem;">
                    <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem;">${lang.name}</h3>
                    <div style="font-size: 0.75rem; color: var(--accent); font-weight: 700; text-transform: uppercase;">${lang.proficiency}</div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        <footer style="margin-top: 8rem; text-align: center; opacity: 0.4; padding-bottom: 4rem;">
            <p>&copy; ${new Date().getFullYear()} ${name}</p>
        </footer>
    </div>
</body>
</html>
    `;
};
