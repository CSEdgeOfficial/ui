export const terminalTemplate = (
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
    const accent = theme.accentColor || '#00ff00';
    const bg = theme.bgColor || '#0D0D0D';
    const text = theme.textColor || '#FFFFFF';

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
  Template: Dev Terminal
-->
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name || 'Portfolio'} | Terminal</title>
    <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        :root {
            --bg: ${bg};
            --text: ${text};
            --accent: ${accent};
            --surface: rgba(255, 255, 255, 0.05);
            --border: rgba(255, 255, 255, 0.1);
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
            font-family: 'Fira Code', monospace;
            background-color: var(--bg);
            color: var(--text);
            line-height: 1.6;
            padding: 2rem;
            margin: 0 auto;
            text-shadow: 0 0 5px rgba(255, 255, 255, 0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
        }

        body::after {
            content: "";
            position: fixed;
            top: 0; left: 0; width: 100vw; height: 100vh;
            background: repeating-linear-gradient(
                0deg,
                rgba(0, 0, 0, 0.15),
                rgba(0, 0, 0, 0.15) 1px,
                transparent 1px,
                transparent 2px
            );
            pointer-events: none;
            z-index: 100;
        }

        .terminal-container {
            width: 100%;
            max-width: 900px;
            position: relative;
            z-index: 10;
        }

        .terminal-window {
            border: 1px solid var(--border);
            border-radius: 8px;
            overflow: hidden;
            background: rgba(0, 0, 0, 0.3);
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5), 0 0 20px rgba(0, 0, 0, 0.8) inset;
            backdrop-filter: blur(10px);
        }

        .terminal-header {
            background: var(--surface);
            padding: 0.75rem 1rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            border-bottom: 1px solid var(--border);
        }

        .dot { width: 12px; height: 12px; border-radius: 50%; }
        .red { background: #ff5f56; }
        .yellow { background: #ffbd2e; }
        .green { background: #27c93f; }

        .terminal-title {
            margin-left: auto;
            margin-right: auto;
            font-size: 0.8rem;
            opacity: 0.5;
        }

        .terminal-content {
            padding: 2rem;
        }

        .prompt { color: var(--accent); margin-right: 0.5rem; }
        .command { font-weight: 600; margin-bottom: 1.5rem; display: block; }
        
        .section { margin-bottom: 3rem; }
        .section-title {
            color: var(--accent);
            font-size: 1.2rem;
            font-weight: 700;
            margin-bottom: 1rem;
            display: flex;
            align-items: center;
        }
        .section-title::after {
            content: "";
            flex: 1;
            height: 1px;
            background: var(--border);
            margin-left: 1rem;
        }

        .bio { margin-bottom: 2rem; opacity: 0.9; }

        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 1.5rem;
        }

        .card {
            border: 1px solid var(--border);
            padding: 1.5rem;
            border-radius: 4px;
            background: rgba(255, 255, 255, 0.02);
            transition: all 0.2s;
        }
        .card:hover { border-color: var(--accent); background: rgba(255, 255, 255, 0.05); }

        .tag {
            font-size: 0.7rem;
            padding: 0.2rem 0.5rem;
            border: 1px solid var(--accent);
            color: var(--accent);
            border-radius: 4px;
            margin-right: 0.5rem;
            display: inline-block;
            margin-top: 0.5rem;
        }

        .link { color: var(--accent); text-decoration: none; border-bottom: 1px solid transparent; }
        .link:hover { border-bottom-color: var(--accent); }

        .skill-list { display: flex; flex-wrap: wrap; gap: 1rem; }
        .skill-item { color: var(--accent); }
        .skill-item::before { content: "> "; }

        @media (max-width: 600px) {
            body { padding: 1rem; }
            .terminal-content { padding: 1rem; }
        }

        .cursor {
            display: inline-block;
            width: 10px;
            height: 20px;
            background: var(--accent);
            vertical-align: middle;
            animation: blink 1s infinite;
        }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
    </style>
</head>
<body>
    <div class="terminal-container">
    <div class="terminal-window">
        <div class="terminal-header">
            <div class="dot red"></div>
            <div class="dot yellow"></div>
            <div class="dot green"></div>
            <div class="terminal-title">bash -- ${name?.toLowerCase().replace(/\\s+/g, '-')}.sh</div>
        </div>
        <div class="terminal-content">
            <div class="command">
                <span class="prompt">$</span>whoami
                <div class="bio">
                    <h1 style="font-size: 2rem; margin: 1rem 0;">${name || 'Anonymous User'}</h1>
                    <p>${about || 'System administrator and developer.'}</p>
                </div>
            </div>

            <div class="section">
                <div class="section-title">CONTACT_INFO</div>
                <p>EMAIL: <a href="mailto:${contactLinks.email}" class="link">${contactLinks.email}</a></p>
                ${contactLinks.phone ? `<p>PHONE: ${contactLinks.phone}</p>` : ''}
                <div style="margin-top: 1rem;">
                    ${socialLinks.github ? `<a href="${socialLinks.github}" target="_blank" class="link">GITHUB</a> ` : ''}
                    ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" target="_blank" class="link">LINKEDIN</a> ` : ''}
                    ${socialLinks.twitter ? `<a href="${socialLinks.twitter}" target="_blank" class="link">TWITTER</a>` : ''}
                </div>
            </div>

            ${skills.length > 0 ? `
            <div class="section">
                <div class="section-title">SKILLS</div>
                <div class="skill-list">
                    ${skills.map(s => `<span class="skill-item">${s.name}</span>`).join('')}
                </div>
            </div>
            ` : ''}

            ${projects.length > 0 ? `
            <div class="section">
                <div class="section-title">PROJECTS.exe</div>
                <div class="grid">
                    ${projects.map(p => `
                    <div class="card">
                        <div style="font-weight: 700; margin-bottom: 0.5rem;">${p.title}</div>
                        <p style="font-size: 0.85rem; opacity: 0.7;">${p.description}</p>
                        ${p.tags ? p.tags.map(t => `<span class="tag">${t}</span>`).join('') : ''}
                        ${p.url ? `<div style="margin-top: 1rem;"><a href="${p.url}" target="_blank" class="link">./run_demo</a></div>` : ''}
                    </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}

            ${experience.length > 0 ? `
            <div class="section">
                <div class="section-title">HISTORY.log</div>
                ${experience.map(exp => `
                <div style="margin-bottom: 1.5rem;">
                    <div style="color: var(--accent); font-weight: 600;">[${formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}]</div>
                    <div style="font-weight: 700;">${exp.role} @ ${exp.company}</div>
                    <p style="font-size: 0.85rem; opacity: 0.7;">${exp.description || ''}</p>
                </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${education.length > 0 ? `
            <div class="section">
                <div class="section-title">EDUCATION.log</div>
                ${education.map(edu => `
                <div style="margin-bottom: 1.5rem;">
                    <div style="color: var(--accent); font-weight: 600;">[${formatDateRange(edu.startDate, edu.endDate)}]</div>
                    <div style="font-weight: 700;">${edu.degree} in ${edu.field}</div>
                    <div style="font-size: 0.9rem; opacity: 0.8;">${edu.institution} ${edu.gpa ? `(GPA: ${edu.gpa})` : ''}</div>
                    <p style="font-size: 0.85rem; opacity: 0.7;">${edu.description || ''}</p>
                </div>
                `).join('')}
            </div>
            ` : ''}

            ${certifications.length > 0 ? `
            <div class="section">
                <div class="section-title">CERTIFICATIONS.log</div>
                <div class="grid">
                    ${certifications.map(cert => `
                    <div class="card">
                        <div style="font-weight: 700; margin-bottom: 0.5rem;">${cert.name}</div>
                        <div style="font-size: 0.8rem; color: var(--accent);">${cert.issuer} &bull; ${formatDate(cert.date)}</div>
                        ${cert.url ? `<div style="margin-top: 0.5rem;"><a href="${cert.url}" target="_blank" class="link">./view_cert</a></div>` : ''}
                    </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}

            ${awards.length > 0 ? `
            <div class="section">
                <div class="section-title">AWARDS.log</div>
                <div class="grid">
                    ${awards.map(award => `
                    <div class="card">
                        <div style="font-weight: 700; margin-bottom: 0.5rem;">${award.name}</div>
                        <div style="font-size: 0.8rem; color: var(--accent);">${award.issuer} &bull; ${new Date(award.date).getFullYear()}</div>
                        ${award.description ? `<p style="font-size: 0.8rem; opacity: 0.7; margin-top: 0.5rem;">${award.description}</p>` : ''}
                    </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}

            ${testimonials.length > 0 ? `
            <div class="section">
                <div class="section-title">FEEDBACK.log</div>
                <div>
                    ${testimonials.map(t => `
                    <div style="border-left: 2px solid var(--accent); padding-left: 1.5rem; margin-bottom: 2rem;">
                        <p style="font-style: italic; margin-bottom: 1rem; opacity: 0.9;">"${t.text}"</p>
                        <div style="font-weight: 700;">$ finger ${t.name.replace(/\s+/g, '_').toLowerCase()}</div>
                        <div style="font-size: 0.8rem; opacity: 0.6;">${t.role} ${t.company ? `@ ${t.company}` : ''}</div>
                    </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}

            ${languages.length > 0 ? `
            <div class="section">
                <div class="section-title">LANGUAGES.bin</div>
                <div style="display: flex; gap: 2rem; flex-wrap: wrap;">
                    ${languages.map(lang => `
                    <div>
                        <div style="font-weight: 700; color: var(--accent);">${lang.name}</div>
                        <div style="font-size: 0.8rem; opacity: 0.7;">$ echo "${lang.proficiency}"</div>
                    </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}

            <div>
                <span class="prompt">$</span><span class="cursor"></span>
            </div>
        </div>
    </div>
    </div>
</body>
</html>
    `;
};
