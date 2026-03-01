export const holographicGlitchTemplate = (
    name: string,
    about: string,
    image: string | null,
    aboutImage: string | null,
    projects: any[] = [],
    socialLinks: any = {},
    contactLinks: any = {},
    theme: any = {},
    skills: any[] = [],
    experience: any[] = [],
    education: any[] = [],
    certifications: any[] = [],
    languages: any[] = [],
    testimonials: any[] = [],
    awards: any[] = []
): string => {
    const accentColor = "#00f3ff"; // Cyan
    const secondaryColor = "#ff00ff"; // Magenta
    const getSocialIconClass = (platform: string) => {
        const key = platform.toLowerCase();
        if (key === 'github') return 'fab fa-github';
        if (key === 'linkedin') return 'fab fa-linkedin';
        if (key === 'twitter' || key === 'x' || key === 'x-twitter') return 'fab fa-x-twitter';
        if (key === 'instagram') return 'fab fa-instagram';
        if (key === 'website' || key === 'site' || key === 'portfolio') return 'fas fa-globe';
        return 'fas fa-link';
    };

    return `
    <!DOCTYPE html>
    <!--
      Generated with CSEdge Portfolio Builder
      https://csedge.co
      Author: CSEdge - Empowering Developers Worldwide
      Template: Holographic Glitch
    -->
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${name} | Holographic Portfolio</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syncopate:wght@400;700&display=swap" rel="stylesheet">
        <style>
            :root {
                --accent: ${accentColor};
                --secondary: ${secondaryColor};
                --bg: #050510;
            }

            body {
                background-color: var(--bg);
                color: #fff;
                font-family: 'Space Mono', monospace;
                overflow-x: hidden;
            }

            h1, h2, h3 {
                font-family: 'Syncopate', sans-serif;
                text-transform: uppercase;
            }

            /* Glitch Effect */
            .glitch {
                position: relative;
                color: white;
            }

            .glitch::before, .glitch::after {
                content: attr(data-text);
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: var(--bg);
            }

            .glitch::before {
                left: 2px;
                text-shadow: -2px 0 var(--secondary);
                clip: rect(44px, 450px, 56px, 0);
                animation: glitch-anim 5s infinite linear alternate-reverse;
            }

            .glitch::after {
                left: -2px;
                text-shadow: -2px 0 var(--accent);
                clip: rect(44px, 450px, 56px, 0);
                animation: glitch-anim2 5s infinite linear alternate-reverse;
            }

            @keyframes glitch-anim {
                0% { clip: rect(31px, 9999px, 94px, 0); }
                20% { clip: rect(62px, 9999px, 42px, 0); }
                40% { clip: rect(16px, 9999px, 78px, 0); }
                60% { clip: rect(81px, 9999px, 13px, 0); }
                80% { clip: rect(23px, 9999px, 5px, 0); }
                100% { clip: rect(54px, 9999px, 88px, 0); }
            }

            @keyframes glitch-anim2 {
                0% { clip: rect(65px, 9999px, 100px, 0); }
                20% { clip: rect(8px, 9999px, 58px, 0); }
                40% { clip: rect(44px, 9999px, 21px, 0); }
                60% { clip: rect(92px, 9999px, 7px, 0); }
                80% { clip: rect(34px, 9999px, 99px, 0); }
                100% { clip: rect(12px, 9999px, 45px, 0); }
            }

            /* Holographic Background */
            .holo-bg {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: 
                    linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%),
                    linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
                background-size: 100% 4px, 3px 100%;
                z-index: 50;
                pointer-events: none;
                opacity: 0.3;
            }

            .scanline {
                width: 100%;
                height: 100px;
                z-index: 51;
                background: linear-gradient(0deg, rgba(0, 0, 0, 0) 0%, rgba(255, 255, 255, 0.05) 10%, rgba(0, 0, 0, 0.1) 100%);
                opacity: 0.1;
                position: fixed;
                bottom: 100%;
                animation: scanline 10s linear infinite;
                pointer-events: none;
            }

            @keyframes scanline {
                0% { bottom: 100%; }
                80% { bottom: 100%; }
                100% { bottom: -100px; }
            }

            .holo-card {
                background: rgba(255, 255, 255, 0.03);
                border: 1px solid rgba(0, 243, 255, 0.1);
                backdrop-filter: blur(10px);
                transition: all 0.3s ease;
                position: relative;
                overflow: hidden;
            }

            .holo-card:hover {
                border-color: var(--accent);
                box-shadow: 0 0 20px rgba(0, 243, 255, 0.2);
                transform: translateY(-5px);
            }

            .holo-card::after {
                content: '';
                position: absolute;
                top: 0;
                left: -100%;
                width: 50%;
                height: 100%;
                background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
                transition: 0.8s;
            }

            .holo-card:hover::after {
                left: 150%;
            }

            .skill-tag {
                background: rgba(0, 243, 255, 0.05);
                border: 1px solid rgba(0, 243, 255, 0.2);
                padding: 4px 12px;
                font-size: 0.75rem;
                text-transform: uppercase;
                letter-spacing: 1px;
            }

            .nav-link {
                color: rgba(255, 255, 255, 0.6);
                transition: all 0.3s ease;
                position: relative;
            }

            .nav-link:hover {
                color: var(--accent);
                text-shadow: 0 0 8px var(--accent);
            }

            .nav-link.active {
                color: var(--accent);
            }

            .nav-link.active::after {
                content: '';
                position: absolute;
                bottom: -4px;
                left: 0;
                width: 100%;
                height: 2px;
                background: var(--accent);
                box-shadow: 0 0 10px var(--accent);
            }
        </style>
    </head>
    <body>
        <div class="holo-bg"></div>
        <div class="scanline"></div>

        <nav class="fixed top-0 left-0 w-full z-40 bg-[var(--bg)]/80 backdrop-blur-md border-b border-white/5 py-4">
            <div class="max-w-6xl mx-auto px-6 flex justify-between items-center">
                <div class="text-xl font-bold tracking-tighter text-[var(--accent)] glitch" data-text="${name.split(' ')[0]}">${name.split(' ')[0]}</div>
                <div class="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest">
                    <a href="#home" class="nav-link active">Home</a>
                    <a href="#projects" class="nav-link">Projects</a>
                    <a href="#skills" class="nav-link">Skills</a>
                    <a href="#experience" class="nav-link">Exp</a>
                    <a href="#contact" class="nav-link">Contact</a>
                </div>
            </div>
        </nav>

        <main class="max-w-6xl mx-auto px-6 pt-32 pb-20 relative z-10">
            <!-- Hero -->
            <section id="home" class="mb-32 text-center md:text-left flex flex-col md:flex-row items-center gap-12">
                <div class="flex-1 space-y-6">
                    <div class="inline-block py-1 px-3 border border-[var(--accent)] text-[var(--accent)] text-[10px] font-bold uppercase tracking-[0.3em] mb-4">
                        System Connected // 2024
                    </div>
                    <h1 class="text-5xl md:text-7xl font-bold glitch" data-text="${name}">
                        ${name}
                    </h1>
                    <p class="text-lg text-gray-400 max-w-2xl leading-relaxed">
                        ${about}
                    </p>
                    <div class="flex flex-wrap gap-4 justify-center md:justify-start pt-4">
                        ${Object.entries(socialLinks).map(([platform, url]) => url ? `
                            <a href="${url}" target="_blank" class="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all">
                                <i class="${getSocialIconClass(platform)}"></i>
                            </a>
                        ` : '').join('')}
                    </div>
                </div>
                <div class="w-64 h-64 md:w-80 md:h-80 relative group">
                    <div class="absolute inset-0 border-2 border-[var(--accent)] rotate-45 group-hover:rotate-90 transition-all duration-1000 opacity-20"></div>
                    <div class="absolute inset-0 border-2 border-[var(--secondary)] -rotate-45 group-hover:-rotate-90 transition-all duration-1000 opacity-20"></div>
                    <div class="w-full h-full rounded-2xl overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500 border border-white/10">
                        <img src="${image || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0D0D20&color=00f3ff&size=512`}" alt="${name}" class="w-full h-full object-cover">
                    </div>
                </div>
            </section>

            <!-- Skills -->
            <section id="skills" class="mb-32">
                <h2 class="text-3xl font-bold mb-12 flex items-center gap-4">
                    <span class="text-[var(--accent)]">01</span> Skills Data
                </h2>
                <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    ${skills.map((skill: any) => `
                        <div class="holo-card p-4 text-center">
                            <div class="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">${skill.category || 'SKILL'}</div>
                            <div class="text-sm font-bold">${skill.name}</div>
                        </div>
                    `).join('')}
                </div>
            </section>

            <!-- Projects -->
            <section id="projects" class="mb-32">
                <h2 class="text-3xl font-bold mb-12 flex items-center gap-4">
                    <span class="text-[var(--accent)]">02</span> Project Archive
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    ${projects.map((project: any) => `
                        <div class="holo-card group rounded-2xl overflow-hidden">
                            <div class="h-64 overflow-hidden relative">
                                <img src="${project.image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800'}" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700">
                                <div class="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent opacity-80"></div>
                            </div>
                            <div class="p-8">
                                <h3 class="text-xl font-bold mb-2 text-[var(--accent)]">${project.title}</h3>
                                <p class="text-sm text-gray-400 mb-6 leading-relaxed">${project.description}</p>
                                <div class="flex flex-wrap gap-2 mb-6">
                                    ${(project.tags || []).map((tech: string) => `<span class="skill-tag">${tech}</span>`).join('')}
                                </div>
                                <div class="flex gap-4">
                                    ${project.url ? `<a href="${project.url}" target="_blank" class="text-xs font-bold uppercase tracking-widest hover:text-[var(--accent)] transition-all">View Project <i class="fas fa-arrow-right ml-2"></i></a>` : ''}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>

            <!-- Experience & Education -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
                <section id="experience">
                    <h2 class="text-3xl font-bold mb-12 flex items-center gap-4">
                        <span class="text-[var(--accent)]">03</span> Career
                    </h2>
                    <div class="space-y-12">
                        ${experience.map((exp: any) => `
                            <div class="relative pl-8 border-l border-white/10 group">
                                <div class="absolute left-[-5px] top-0 w-[9px] h-[9px] bg-white group-hover:bg-[var(--accent)] transition-all"></div>
                                <div class="text-xs font-bold text-[var(--accent)] uppercase tracking-widest mb-2">${exp.startDate} - ${exp.endDate || 'Present'}</div>
                                <h3 class="text-lg font-bold mb-1">${exp.role}</h3>
                                <div class="text-sm text-gray-500 mb-4 font-bold uppercase">${exp.company}</div>
                                <p class="text-sm text-gray-400 leading-relaxed">${exp.description || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                </section>

                <section id="education">
                    <h2 class="text-3xl font-bold mb-12 flex items-center gap-4">
                        <span class="text-[var(--accent)]">04</span> Academic
                    </h2>
                    <div class="space-y-12">
                        ${education.map((edu: any) => `
                            <div class="relative pl-8 border-l border-white/10 group">
                                <div class="absolute left-[-5px] top-0 w-[9px] h-[9px] bg-white group-hover:bg-[var(--accent)] transition-all"></div>
                                <div class="text-xs font-bold text-[var(--accent)] uppercase tracking-widest mb-2">${edu.startDate} - ${edu.endDate || 'Present'}</div>
                                <h3 class="text-lg font-bold mb-1">${edu.institution}</h3>
                                <div class="text-sm text-gray-500 mb-4 font-bold uppercase">${edu.degree}</div>
                            </div>
                        `).join('')}
                    </div>
                </section>
            </div>

            <!-- Awards / Extra Info -->
            <section class="mb-32">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    ${languages.length > 0 ? `
                        <div class="holo-card p-8">
                            <h3 class="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-6">Languages</h3>
                            <div class="space-y-4">
                                ${languages.map((l: any) => `
                                    <div class="flex justify-between items-center text-xs">
                                        <span class="font-bold">${l.name}</span>
                                        <span class="text-gray-500">${l.proficiency}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                    
                    ${awards.length > 0 ? `
                        <div class="holo-card p-8 md:col-span-2">
                            <h3 class="text-sm font-bold uppercase tracking-[0.2em] text-[var(--secondary)] mb-6">Achievements</h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                ${awards.map((a: any) => `
                                    <div class="flex gap-4 items-start">
                                        <div class="text-[var(--secondary)] text-lg"><i class="fas fa-trophy"></i></div>
                                        <div>
                                            <div class="text-xs font-bold">${a.name}</div>
                                            <div class="text-[10px] text-gray-500 uppercase mt-1">${a.issuer} // ${a.date}</div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>
            </section>

            <!-- Testimonials -->
            ${testimonials.length > 0 ? `
                <section class="mb-32">
                    <h2 class="text-3xl font-bold mb-12 flex items-center gap-4">
                        <span class="text-[var(--accent)]">05</span> Transmission
                    </h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        ${testimonials.map((t: any) => `
                            <div class="holo-card p-8 italic">
                                <p class="text-gray-400 mb-6 font-medium leading-relaxed">"${t.text}"</p>
                                <div class="flex items-center gap-4 not-italic">
                                    <div class="w-10 h-10 rounded-full border border-[var(--accent)] flex items-center justify-center font-bold text-xs">
                                        ${t.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div class="text-xs font-bold">${t.name}</div>
                                        <div class="text-[10px] text-gray-500 uppercase tracking-widest">${t.role}</div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </section>
            ` : ''}

            <!-- Contact -->
            <section id="contact" class="pt-20 border-t border-white/5 text-center">
                <h2 class="text-5xl md:text-7xl font-bold mb-12 glitch" data-text="Get In Touch">Get In Touch</h2>
                <div class="flex flex-col md:flex-row justify-center gap-12 items-center">
                    <a href="mailto:${contactLinks.email}" class="text-lg md:text-2xl font-bold hover:text-[var(--accent)] transition-all flex items-center gap-4">
                        <span class="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center group-hover:border-[var(--accent)]">
                            <i class="fas fa-envelope"></i>
                        </span>
                        ${contactLinks.email}
                    </a>
                    ${contactLinks.phone ? `
                    <a href="tel:${contactLinks.phone}" class="text-lg md:text-2xl font-bold hover:text-[var(--accent)] transition-all flex items-center gap-4">
                        <span class="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center group-hover:border-[var(--accent)]">
                            <i class="fas fa-phone"></i>
                        </span>
                        ${contactLinks.phone}
                    </a>
                    ` : ''}
                </div>
            </section>
        </main>

        <footer class="py-12 border-t border-white/5 text-center text-[10px] font-bold uppercase tracking-[0.5em] text-gray-600">
            &copy; ${new Date().getFullYear()} ${name}
        </footer>

        <script>
            // Smooth reveal on scroll
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('opacity-100');
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, { threshold: 0.1 });

            document.querySelectorAll('section').forEach(section => {
                section.classList.add('opacity-0', 'transition-all', 'duration-1000');
                section.style.transform = 'translateY(30px)';
                observer.observe(section);
            });
        </script>
    </body>
    </html>
  `;
};
