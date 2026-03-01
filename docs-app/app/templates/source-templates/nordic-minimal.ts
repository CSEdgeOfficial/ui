export const nordicMinimalTemplate = (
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
    const accent = '#000000';
    const bg = '#FFFFFF';
    const text = '#1A1A1A';
    const secondary = '#F4F4F4';

    const formatDate = (dateStr?: string) => {
        if (!dateStr) return "";
        try {
            const date = new Date(dateStr);
            if (isNaN(date.getTime())) return dateStr;
            return new Intl.DateTimeFormat('en-US', { year: 'numeric' }).format(date);
        } catch { return dateStr; }
    };

    return `
<!DOCTYPE html>
<!--
  Generated with CSEdge Portfolio Builder
  https://csedge.co
  Author: CSEdge - Empowering Developers Worldwide
  Template: Nordic Minimal
-->
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name || 'Portfolio'} | Nordic Minimal</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            background-color: ${bg};
            color: ${text};
            font-family: 'Outfit', sans-serif;
            line-height: 1.5;
            padding: 4vw;
            overflow-x: hidden;
        }

        .container { max-width: 1400px; margin: 0 auto; }

        header {
            min-height: 80vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            border-bottom: 2px solid #000;
            margin-bottom: 5rem;
            padding: 4rem 0;
        }

        .name {
            font-size: clamp(4rem, 12vw, 10rem);
            font-weight: 800;
            letter-spacing: -0.05em;
            line-height: 0.9;
            text-transform: uppercase;
        }

        .about {
            font-size: clamp(1.5rem, 3vw, 2.5rem);
            margin-top: 2rem;
            max-width: 900px;
            font-weight: 300;
        }

        .social-links {
            display: flex;
            gap: 2rem;
            margin-top: 3rem;
        }

        .social-link {
            color: #000;
            text-decoration: none;
            font-weight: 600;
            font-size: 0.9rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            border-bottom: 1px solid transparent;
            transition: 0.3s;
        }

        .social-link:hover {
            border-bottom-color: #000;
        }

        section { margin-bottom: 10rem; }

        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
            margin-bottom: 3rem;
            border-bottom: 1px solid #000;
            padding-bottom: 1rem;
        }

        .section-title {
            font-size: 1rem;
            text-transform: uppercase;
            letter-spacing: 0.2rem;
            font-weight: 600;
        }

        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
        
        .nordic-item {
            padding: 2.5rem;
            background: ${secondary};
            border-radius: 0;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            height: 100%;
            transition: 0.3s;
        }

        .nordic-item:hover {
            background: #EEE;
        }

        .project-img {
            width: 100%;
            height: 300px;
            object-fit: cover;
            margin-bottom: 1.5rem;
            filter: grayscale(1);
            transition: 0.5s;
        }

        .nordic-item:hover .project-img {
            filter: grayscale(0);
        }

        .skill-list {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 1.5rem;
        }

        .skill-tag {
            font-size: 1.5rem;
            font-weight: 600;
            border-bottom: 2px solid #000;
            padding-bottom: 0.5rem;
        }

        .testimonial-box {
            font-size: 1.5rem;
            line-height: 1.3;
            margin-bottom: 2rem;
            font-weight: 300;
        }

        .language-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 1rem;
        }

        .lang-card {
            border: 1px solid #000;
            padding: 1.5rem;
            text-align: center;
        }

        .award-title {
            font-size: 1.5rem;
            font-weight: 600;
            margin-bottom: 0.5rem;
        }

        footer {
            margin-top: 10rem;
            padding: 4rem 0;
            border-top: 1px solid #000;
            display: flex;
            justify-content: space-between;
            font-weight: 600;
            font-size: 0.9rem;
            text-transform: uppercase;
        }

        @media (max-width: 900px) {
            .grid-2, .grid-3 { grid-template-columns: 1fr; }
            .name { font-size: 4rem; }
            footer { flex-direction: column; gap: 1rem; text-align: center; }
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1 class="name">${name || 'MINIMAL'}</h1>
            <p class="about">${about || 'Simplifying the complex through intentional design and engineering.'}</p>
            <div class="social-links">
                ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" class="social-link" target="_blank">LinkedIn</a>` : ''}
                ${socialLinks.github ? `<a href="${socialLinks.github}" class="social-link" target="_blank">GitHub</a>` : ''}
                ${socialLinks.twitter ? `<a href="${socialLinks.twitter}" class="social-link" target="_blank">Twitter</a>` : ''}
                ${contactLinks.email ? `<a href="mailto:${contactLinks.email}" class="social-link">Email</a>` : ''}
            </div>
        </header>

        ${skills.length > 0 ? `
        <section>
            <div class="section-header">
                <h2 class="section-title">Core Skills</h2>
                <span>(${skills.length})</span>
            </div>
            <div class="skill-list">
                ${skills.map(s => `<div class="skill-tag">${s.name}</div>`).join('')}
            </div>
        </section>
        ` : ''}

        ${projects.length > 0 ? `
        <section>
            <div class="section-header">
                <h2 class="section-title">Case Studies</h2>
            </div>
            <div class="grid-2">
                ${projects.map(p => `
                <div class="nordic-item">
                    <div>
                        ${p.image ? `<img src="${p.image}" class="project-img" alt="${p.title}">` : ''}
                        <h3 style="font-size: 2.5rem; font-weight: 600; line-height: 1;">${p.title}</h3>
                        <p style="margin-top: 1.5rem; opacity: 0.6;">${p.description}</p>
                    </div>
                    ${p.url ? `<a href="${p.url}" target="_blank" style="margin-top: 2rem; display: inline-block; font-weight: 800; text-transform: uppercase; color: #000; text-decoration: none; border-bottom: 2px solid #000;">View Case <i class="fas fa-arrow-right"></i></a>` : ''}
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${experience.length > 0 ? `
        <section>
            <div class="section-header">
                <h2 class="section-title">Timeline</h2>
                <span>(${experience.length})</span>
            </div>
            <div class="grid-2">
                ${experience.map(exp => `
                <div class="nordic-item">
                    <div>
                        <div style="font-size: 0.8rem; margin-bottom: 1rem; font-weight: 800;">${formatDate(exp.startDate)} — ${exp.currentlyWorking ? 'NOW' : formatDate(exp.endDate)}</div>
                        <h3 style="font-size: 2rem; font-weight: 600; line-height: 1.1;">${exp.role}</h3>
                        <p style="margin-top: 0.5rem; opacity: 0.6; font-weight: 600;">${exp.company}</p>
                        <p style="margin-top: 1rem; font-size: 0.9rem;">${exp.description || ''}</p>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${education.length > 0 ? `
        <section>
            <div class="section-header">
                <h2 class="section-title">Education</h2>
            </div>
            <div class="grid-2">
                ${education.map(edu => `
                <div class="nordic-item" style="background: #000; color: #FFF;">
                    <div>
                        <div style="font-size: 0.8rem; margin-bottom: 1rem; opacity: 0.5;">${formatDate(edu.startDate)} — ${formatDate(edu.endDate)}</div>
                        <h3 style="font-size: 2rem; font-weight: 600; line-height: 1.1;">${edu.degree}</h3>
                        <p style="margin-top: 0.5rem; font-weight: 600;">${edu.institution}</p>
                        <p style="margin-top: 0.5rem; opacity: 0.7;">${edu.field} ${edu.gpa ? `&bull; GPA: ${edu.gpa}` : ''}</p>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${awards.length > 0 ? `
        <section>
            <div class="section-header">
                <h2 class="section-title">Awards</h2>
            </div>
            <div style="display: flex; flex-direction: column; gap: 2rem;">
                ${awards.map(award => `
                <div style="border-bottom: 1px solid #EEE; padding-bottom: 2rem; display: flex; justify-content: space-between; align-items: flex-end;">
                    <div>
                        <h3 class="award-title">${award.name}</h3>
                        <p style="opacity: 0.6;">${award.issuer}</p>
                        ${award.description ? `<p style="margin-top: 0.5rem; font-size: 0.9rem;">${award.description}</p>` : ''}
                    </div>
                    <div style="font-weight: 600;">${formatDate(award.date)}</div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${certifications.length > 0 ? `
        <section>
            <div class="section-header">
                <h2 class="section-title">Credentials</h2>
            </div>
            <div class="grid-3">
                ${certifications.map(cert => `
                <div class="lang-card" style="text-align: left;">
                    <div style="font-size: 0.8rem; opacity: 0.5; margin-bottom: 0.5rem;">${formatDate(cert.date)}</div>
                    <h3 style="font-size: 1.25rem; font-weight: 600;">${cert.name}</h3>
                    <p style="opacity: 0.6; margin-bottom: 1rem;">${cert.issuer}</p>
                    ${cert.url ? `<a href="${cert.url}" target="_blank" style="font-size: 0.7rem; font-weight: 800; text-transform: uppercase; color: #000; text-decoration: none; border-bottom: 1px solid #000;">Verify</a>` : ''}
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${testimonials.length > 0 ? `
        <section>
            <div class="section-header">
                <h2 class="section-title">Voices</h2>
            </div>
            <div class="grid-2">
                ${testimonials.map(t => `
                <div class="nordic-item" style="background: #000; color: #FFF;">
                    <p class="testimonial-box">"${t.text}"</p>
                    <div>
                        <p style="font-weight: 600;">${t.name}</p>
                        <p style="font-size: 0.8rem; opacity: 0.5;">${t.role} @ ${t.company || 'Studio'}</p>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        ${languages.length > 0 ? `
        <section>
            <div class="section-header">
                <h2 class="section-title">Languages</h2>
            </div>
            <div class="language-grid">
                ${languages.map(lang => `
                <div class="lang-card">
                    <div style="font-weight: 800;">${lang.name}</div>
                    <div style="font-size: 0.7rem; margin-top: 0.5rem; opacity: 0.5;">${lang.proficiency}</div>
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        <footer>
            <span>&copy; ${new Date().getFullYear()}</span>
            <span>${name}</span>
            <span>NORDIC EDITION / CSEDGE</span>
        </footer>
    </div>
</body>
</html>
    `;
};
