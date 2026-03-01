export const bentoTemplate = (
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
    // Theme Calculations
    const isDark = isColorDark(theme.bgColor);
    const accent = theme.accentColor || '#3B82F6';
    const cardBg = isDark ? 'rgba(255,255,255,0.03)' : '#ffffff';
    const cardBorder = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';
    const textSecondary = isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)';
    const bgPattern = isDark ? 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)' : 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.05) 1px, transparent 0)';

    // Helpers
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
  Template: Bento Grid
-->
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes">
    <title>${name || 'Portfolio'}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --bg: ${theme.bgColor};
            --text: ${theme.textColor};
            --accent: ${accent};
            --card-bg: ${cardBg};
            --card-border: ${cardBorder};
            --text-secondary: ${textSecondary};
            --spacing-base: 1rem;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

        body {
            font-family: 'Plus Jakarta Sans', sans-serif;
            background-color: var(--bg);
            background-image: ${bgPattern};
            background-size: 24px 24px;
            color: var(--text);
            line-height: 1.5;
            padding: var(--spacing-base);
            min-height: 100vh;
        }

        /* Bento Grid Wrapper */
        .wrapper {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1fr;
            gap: 1rem;
            padding-bottom: 2rem;
        }

        /* Responsive Grid Columns */
        @media (min-width: 640px) {
            .wrapper { grid-template-columns: repeat(2, 1fr); gap: 1.25rem; }
            body { padding: 2rem; }
        }
        @media (min-width: 1024px) {
            .wrapper { grid-template-columns: repeat(4, 1fr); grid-auto-rows: minmax(180px, auto); gap: 1.5rem; }
        }

        /* Card Base Styles */
        .bento-card {
            background: var(--card-bg);
            border: 1px solid var(--card-border);
            border-radius: 20px;
            padding: 1.25rem;
            position: relative;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        @media (min-width: 1024px) {
             .bento-card { padding: 2rem; border-radius: 24px; }
             .bento-card:hover { transform: translateY(-4px); border-color: var(--accent); z-index: 10; shadow: 0 10px 40px -10px rgba(0,0,0,0.1); }
        }

        /* Desktop Grid Spans */
        @media (min-width: 1024px) {
            .col-span-1 { grid-column: span 1; }
            .col-span-2 { grid-column: span 2; }
            .col-span-3 { grid-column: span 3; }
            .col-span-4 { grid-column: span 4; }
            .row-span-1 { grid-row: span 1; }
            .row-span-2 { grid-row: span 2; }
        }
        /* Mobile/Tablet overrides to natural flow usually usually, but let's enforce some for tablet */
        @media (min-width: 640px) and (max-width: 1023px) {
             .profile-card { grid-column: span 2; }
             .edu-card { grid-column: span 2; }
        }

        /* 1. Profile Card */
        .profile-card {
            background: linear-gradient(135deg, var(--card-bg) 0%, rgba(var(--accent), 0.05) 100%);
            justify-content: center;
            text-align: center;
            align-items: center;
        }
        @media (min-width: 640px) { 
            .profile-card { text-align: left; align-items: flex-start; justify-content: center; padding-left: 2.5rem; }
        }

        .profile-content-wrapper {
            position: relative; z-index: 2; width: 100%;
        }
        
        .profile-img {
            width: 80px; height: 80px;
            border-radius: 50%;
            object-fit: cover;
            margin-bottom: 1rem;
            border: 3px solid var(--bg);
            box-shadow: 0 8px 16px rgba(0,0,0,0.1);
        }
        @media (min-width: 640px) { .profile-img { width: 100px; height: 100px; } }

        .profile-name { 
            font-size: 1.75rem; 
            font-weight: 800; 
            margin-bottom: 0.5rem; 
            line-height: 1.1;
            letter-spacing: -0.02em;
        }
        @media (min-width: 1024px) { .profile-name { font-size: 2.5rem; } }

        .profile-bio { 
            color: var(--text-secondary); 
            font-size: 0.95rem; 
            margin-bottom: 1.5rem;
            max-width: 90%;
            margin-left: auto; margin-right: auto;
        }
        @media (min-width: 640px) { .profile-bio { margin-left: 0; margin-right: 0; max-width: 80%; } }

        /* 2. Social Card */
        .social-card {
            background: var(--accent);
            color: white;
            border: none;
            justify-content: center;
            align-items: center;
            min-height: 120px;
        }
        .social-links { display: flex; gap: 1.5rem; font-size: 1.5rem; }
        .social-link { color: rgba(255,255,255,0.9); transition: transform 0.2s; display: block; }
        .social-link:active { transform: scale(0.9); }
        .social-label { font-size: 0.8rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin-top: 1rem; opacity: 0.8; }

        /* 3. Skills */
        .skills-card { align-items: flex-start; }
        .skills-wrapper { display: flex; flex-wrap: wrap; gap: 0.6rem; }
        .skill-pill {
            padding: 0.4rem 0.8rem;
            background: rgba(125,125,125,0.1);
            border-radius: 8px;
            font-weight: 600;
            font-size: 0.8rem;
            white-space: nowrap;
        }

        /* 4. Experience */
        .exp-list { display: flex; flex-direction: column; gap: 1rem; }
        .exp-item { 
            padding-bottom: 1rem; 
            border-bottom: 1px solid var(--card-border); 
            display: flex; flex-direction: column; gap: 0.2rem;
        }
        .exp-item:last-child { border: none; padding-bottom: 0; }
        .exp-role { font-weight: 700; font-size: 1rem; }
        .exp-company { color: var(--accent); font-weight: 600; font-size: 0.85rem; }
        .exp-date { font-size: 0.75rem; color: var(--text-secondary); font-family: monospace; opacity: 0.8; }

        /* 5. Projects */
        .project-card { padding: 0; border-radius: 20px; }
        .project-img {
            width: 100%;
            height: 180px;
            object-fit: cover;
            border-bottom: 1px solid var(--card-border);
        }
        @media (min-width: 1024px) { .project-img { height: 160px; } }
        
        .project-content { padding: 1.25rem; flex: 1; display: flex; flex-direction: column; }
        .project-title { font-weight: 700; font-size: 1.1rem; margin-bottom: 0.4rem; line-height: 1.2; }
        .project-desc { 
            font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 1rem; 
            display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
            line-height: 1.4;
        }
        .tags { display: flex; gap: 0.4rem; flex-wrap: wrap; margin-top: auto; }
        .tag { font-size: 0.7rem; padding: 0.2rem 0.6rem; background: var(--bg); border: 1px solid var(--card-border); border-radius: 100px; font-weight: 600; color: var(--text-secondary); }

        /* 6. Education */
        .edu-grid { display: grid; gap: 1rem; grid-template-columns: 1fr; }
        @media (min-width: 640px) { .edu-grid { grid-template-columns: repeat(2, 1fr); } }
        .edu-item { padding: 1rem; background: rgba(125,125,125,0.03); border-radius: 12px; }

        /* UI Elements */
        h2 { 
            font-weight: 700; font-size: 1.2rem; margin-bottom: 1rem; 
            display: flex; align-items: center; gap: 0.5rem; 
            letter-spacing: -0.01em; opacity: 0.9;
        }
        h2 i { color: var(--accent); font-size: 1rem; }

        .btn {
            display: inline-flex; align-items: center; gap: 0.5rem;
            padding: 0.6rem 1.2rem;
            background: var(--text);
            color: var(--bg);
            text-decoration: none;
            border-radius: 50px;
            font-weight: 600;
            font-size: 0.9rem;
            transition: all 0.2s;
            margin-top: 0.5rem;
            border: 1px solid transparent;
        }
        .btn:hover { opacity: 0.9; transform: translateY(-1px); }
        .btn-outline { background: transparent; color: var(--text); border-color: var(--card-border); }

        .contact-btn {
            background: var(--accent); color: white;
            box-shadow: 0 4px 12px rgba(var(--accent), 0.3);
        }

    </style>
</head>
<body>
    <div class="wrapper">
        <!-- 1. Profile Bio (Large) -->
        <!-- Mobile: Full Width, Desktop: 2x2 -->
        <div class="bento-card col-span-2 row-span-2 profile-card">
            <div class="profile-content-wrapper">
                <img src="${image || `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'User')}&background=random`}" class="profile-img" alt="Profile">
                <h1 class="profile-name">${name || 'Your Name'}</h1>
                <p class="profile-bio">${about || 'A creative mind building digital solutions.'}</p>
                
                <div style="display: flex; gap: 0.8rem; flex-wrap: wrap; justify-content: inherit;">
                     ${contactLinks.email ? `<a href="mailto:${contactLinks.email}" class="btn contact-btn"><i class="fas fa-envelope"></i> Contact Me</a>` : ''}
                     ${contactLinks.phone ? `<a href="tel:${contactLinks.phone}" class="btn btn-outline"><i class="fas fa-phone"></i> Call</a>` : ''}
                </div>
            </div>
        </div>

        <!-- 2. Social Links -->
        <div class="bento-card col-span-1 row-span-1 social-card">
            <div class="social-links">
                ${socialLinks.github ? `<a href="${socialLinks.github}" target="_blank" class="social-link" aria-label="GitHub"><i class="fab fa-github"></i></a>` : ''}
                ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" target="_blank" class="social-link" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>` : ''}
                ${socialLinks.twitter ? `<a href="${socialLinks.twitter}" target="_blank" class="social-link" aria-label="Twitter"><i class="fab fa-twitter"></i></a>` : ''}
            </div>
            <div class="social-label">Connect</div>
        </div>

        <!-- 3. Skills -->
        <div class="bento-card col-span-1 row-span-1 skills-card">
            <h2><i class="fas fa-code"></i> Skills</h2>
            <div class="skills-wrapper">
                ${skills.length > 0 ? skills.slice(0, 10).map(s => `<div class="skill-pill">${s.name}</div>`).join('') : '<div class="skill-pill">HTML</div><div class="skill-pill">Design</div><div class="skill-pill">React</div>'}
                 ${skills.length > 10 ? `<div class="skill-pill" style="opacity:0.6">+${skills.length - 10} more</div>` : ''}
            </div>
        </div>

        <!-- 4. Experience -->
        ${experience.length > 0 ? `
        <div class="bento-card col-span-1 row-span-2" style="grid-row: span 2;">
            <h2><i class="fas fa-briefcase"></i> Experience</h2>
            <div class="exp-list">
                ${experience.slice(0, 3).map(exp => `
                <div class="exp-item">
                    <span class="exp-date">${formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</span>
                    <div class="exp-role">${exp.role}</div>
                    <div class="exp-company">${exp.company}</div>
                </div>
                `).join('')}
            </div>
        </div>
        ` : ''}

        <!-- 5. Projects -->
        ${projects.map(p => `
        <div class="bento-card col-span-1 row-span-1 project-card">
            <img src="${p.image || `https://placehold.co/600x400/222/white?text=${encodeURIComponent(p.title)}`}" class="project-img" alt="${p.title}">
            <div class="project-content">
                <h3 class="project-title">${p.title}</h3>
                <p class="project-desc">${p.description}</p>
                <div class="tags">
                    ${(p.tags || []).slice(0, 2).map(t => `<span class="tag">#${t}</span>`).join('')}
                </div>
                ${p.url ? `<a href="${p.url}" target="_blank" class="btn btn-outline" style="margin-top:1rem; padding:0.4rem 1rem; font-size:0.8rem; width:100%; justify-content:center;">View Project</a>` : ''}
            </div>
        </div>
        `).join('')}

        <!-- 6. Education -->
        ${education.length > 0 ? `
        <div class="bento-card col-span-2 edu-card">
            <h2><i class="fas fa-graduation-cap"></i> Education</h2>
            <div class="edu-grid">
                ${education.map(edu => `
                <div class="edu-item">
                    <div style="font-weight: 700; font-size: 0.95rem;">${edu.degree}</div>
                    <div style="color: var(--accent); font-size: 0.85rem; margin: 0.2rem 0;">${edu.institution}</div>
                    <div style="font-size: 0.8rem; opacity: 0.6; font-family: monospace;">${formatDateRange(edu.startDate, edu.endDate)}</div>
                </div>
                `).join('')}
            </div>
        </div>
        ` : ''}

        ${certifications.length > 0 ? `
        <div class="bento-card col-span-2 edu-card">
            <h2><i class="fas fa-award"></i> Certifications</h2>
            <div class="edu-grid">
                ${certifications.map(cert => `
                <div class="edu-item">
                    <div style="font-weight: 700; font-size: 0.95rem;">${cert.name}</div>
                    <div style="color: var(--accent); font-size: 0.85rem; margin: 0.2rem 0;">${cert.issuer}</div>
                    <div style="font-size: 0.8rem; opacity: 0.6; font-family: monospace;">${formatDate(cert.date)}</div>
                    ${cert.url ? `<a href="${cert.url}" target="_blank" class="social-link" style="font-size: 0.75rem; margin-top: 0.5rem; display: inline-block;">Verify <i class="fas fa-external-link-alt" style="font-size: 0.65rem;"></i></a>` : ''}
                </div>
                `).join('')}
            </div>
        </div>
        ` : ''}

        ${awards.length > 0 ? `
        <div class="bento-card col-span-1 edu-card">
            <h2><i class="fas fa-trophy"></i> Elite Awards</h2>
            <div style="display: flex; flex-direction: column; gap: 1rem;">
                ${awards.map(award => `
                <div class="edu-item">
                    <div style="font-weight: 700; font-size: 0.9rem;">${award.name}</div>
                    <div style="color: var(--accent); font-size: 0.75rem; margin-top: 0.1rem;">${award.issuer}</div>
                </div>
                `).join('')}
            </div>
        </div>
        ` : ''}

        ${languages.length > 0 ? `
        <div class="bento-card col-span-1 edu-card">
            <h2><i class="fas fa-globe"></i> Global Reach</h2>
            <div style="display: flex; flex-direction: column; gap: 1rem;">
                ${languages.map(lang => `
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="font-weight: 700; font-size: 0.9rem;">${lang.name}</div>
                    <div style="font-size: 0.7rem; opacity: 0.6; font-family: monospace; background: var(--card-border); padding: 2px 6px; border-radius: 4px;">${lang.proficiency}</div>
                </div>
                `).join('')}
            </div>
        </div>
        ` : ''}

        ${testimonials.length > 0 ? `
        <div class="bento-card col-span-2">
            <h2><i class="fas fa-quote-left"></i> Endorsements</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1rem;">
                ${testimonials.map(t => `
                <div style="background: rgba(0,0,0,0.1); border: 1px solid var(--card-border); padding: 1.5rem; border-radius: 1rem;">
                    <p style="font-style: italic; font-size: 0.9rem; margin-bottom: 1rem; line-height: 1.5;">"${t.text}"</p>
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <div style="width: 2rem; height: 2rem; background: var(--accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.7rem; color: #fff;">${t.name.charAt(0)}</div>
                        <div>
                            <div style="font-weight: 700; font-size: 0.85rem;">${t.name}</div>
                            <div style="font-size: 0.7rem; opacity: 0.5;">${t.role}</div>
                        </div>
                    </div>
                </div>
                `).join('')}
            </div>
        </div>
        ` : ''}
        
    </div>
    
    <!-- Footer for Mobile mainly -->
    <footer style="text-align: center; margin-top: 2rem; opacity: 0.5; font-size: 0.8rem;">
        <p>&copy; ${new Date().getFullYear()} ${name}</p>
    </footer>

</body>
</html>
  `;
};

// Internal Helpers
function hexToRgb(hex: string) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) } : { r: 0, g: 0, b: 0 };
}
function isColorDark(color: string) {
    const rgb = hexToRgb(color);
    return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000 < 128;
}
