export const retroCyberpunkTemplate = (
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
    const primary = "#ff0055"; // Pink
    const secondary = "#00ff9f"; // Green
    const accent = "#3d144c"; // Dark Purple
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
      Template: Retro Cyberpunk
    -->
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${name} | Cyberpunk Portfolio</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;500;700&display=swap" rel="stylesheet">
        <style>
            :root {
                --primary: ${primary};
                --secondary: ${secondary};
                --accent: ${accent};
                --bg: #0b0e14;
            }

            body {
                background-color: var(--bg);
                color: #fff;
                font-family: 'Rajdhani', sans-serif;
                overflow-x: hidden;
            }

            h1, h2, h3 {
                font-family: 'Orbitron', sans-serif;
            }

            /* Retro Grid Background */
            .cyber-grid {
                position: fixed;
                bottom: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(transparent 0%, rgba(61, 20, 76, 0.4) 50%, rgba(255, 0, 85, 0.2) 100%);
                perspective: 1000px;
                z-index: -1;
            }

            .grid-floor {
                position: absolute;
                bottom: 0;
                width: 200%;
                height: 100%;
                left: -50%;
                background-image: 
                    linear-gradient(rgba(255, 0, 85, 0.3) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255, 0, 85, 0.3) 1px, transparent 1px);
                background-size: 50px 50px;
                transform: rotateX(60deg);
                animation: grid-move 5s linear infinite;
                transform-origin: bottom;
            }

            @keyframes grid-move {
                0% { background-position: 0 0; }
                100% { background-position: 0 50px; }
            }

            /* CRT Flicker */
            .crt-flicker {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(18, 16, 16, 0.1);
                opacity: 0;
                z-index: 100;
                pointer-events: none;
                animation: flicker 0.15s infinite;
            }

            @keyframes flicker {
                0% { opacity: 0.1; }
                50% { opacity: 0.02; }
                100% { opacity: 0.08; }
            }

            /* Scanlines */
            .scanlines {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.1) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.02), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.02));
                background-size: 100% 2px, 3px 100%;
                z-index: 99;
                pointer-events: none;
            }

            .cyber-button {
                background: transparent;
                border: 2px solid var(--primary);
                color: var(--primary);
                padding: 10px 20px;
                text-transform: uppercase;
                letter-spacing: 2px;
                font-weight: 900;
                position: relative;
                transition: all 0.3s;
                clip-path: polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%);
                display: inline-block;
                text-decoration: none;
            }

            .cyber-button:hover {
                background: var(--primary);
                color: #fff;
                box-shadow: 0 0 20px var(--primary);
            }

            .cyber-card {
                background: rgba(15, 15, 30, 0.8);
                border: 1px solid var(--secondary);
                box-shadow: 5px 5px 0 var(--primary);
                transition: all 0.3s;
            }

            .cyber-card:hover {
                transform: translate(-5px, -5px);
                box-shadow: 10px 10px 0 var(--primary);
            }

            .glow-text {
                color: #fff;
                text-shadow: 0 0 10px var(--primary), 0 0 20px var(--primary);
            }

            .neon-border {
                position: relative;
            }

            .neon-border::before {
                content: '';
                position: absolute;
                top: -2px;
                left: -2px;
                right: -2px;
                bottom: -2px;
                background: linear-gradient(45deg, var(--primary), var(--secondary));
                z-index: -1;
                filter: blur(5px);
                opacity: 0.5;
            }

            .tag {
                background: var(--accent);
                color: var(--secondary);
                font-family: 'Press Start 2P', cursive;
                font-size: 8px;
                padding: 4px 8px;
                border: 1px solid var(--secondary);
            }
        </style>
    </head>
    <body>
        <div class="cyber-grid"><div class="grid-floor"></div></div>
        <div class="crt-flicker"></div>
        <div class="scanlines"></div>

        <nav class="p-6 flex justify-between items-center relative z-50">
            <div class="text-2xl font-black text-white glow-text">${name.split(' ')[0]}</div>
            <div class="flex gap-6 text-[10px] uppercase font-bold tracking-tighter">
                <a href="#projects" class="hover:text-[var(--primary)] transition-all text-white no-underline">[ PROJECTS ]</a>
                <a href="#skills" class="hover:text-[var(--primary)] transition-all text-white no-underline">[ ABILITIES ]</a>
                <a href="#contact" class="hover:text-[var(--primary)] transition-all text-white no-underline">[ COMMS ]</a>
            </div>
        </nav>

        <main class="max-w-6xl mx-auto px-6 pt-20 pb-40 relative z-10">
            <!-- Hero -->
            <section class="mb-40 flex flex-col md:flex-row items-center gap-16">
                <div class="flex-1">
                    <div class="tag inline-block mb-6">ACCESS_GRANTED: PORTFOLIO_V2.0</div>
                    <h1 class="text-6xl md:text-8xl font-black mb-8 italic glow-text tracking-tighter">
                        ${name}
                    </h1>
                    <p class="text-xl text-gray-300 max-w-xl leading-relaxed border-l-4 border-[var(--secondary)] pl-6">
                        ${about}
                    </p>
                    <div class="flex gap-6 mt-12">
                        ${Object.entries(socialLinks).map(([platform, url]) => url ? `
                            <a href="${url}" class="text-2xl hover:text-[var(--secondary)] hover:scale-125 transition-all text-white">
                                <i class="${getSocialIconClass(platform)}"></i>
                            </a>
                        ` : '').join('')}
                    </div>
                </div>
                <div class="w-64 h-64 md:w-96 md:h-96 relative group">
                    <div class="absolute -inset-4 border-2 border-[var(--primary)] animate-pulse"></div>
                    <div class="absolute -inset-2 border-2 border-[var(--secondary)] animate-pulse delay-75"></div>
                    <div class="w-full h-full bg-black border border-white/10 overflow-hidden grayscale contrast-125">
                        <img src="${image || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=ff0055&color=fff&size=512`}" alt="${name}" class="w-full h-full object-cover">
                    </div>
                </div>
            </section>

            <!-- Projects -->
            <section id="projects" class="mb-40">
                <h2 class="text-4xl font-black mb-16 italic underline decoration-[var(--primary)] decoration-8 underline-offset-8 text-white">CORE_ASSETS</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    ${projects.map((project: any) => `
                        <div class="cyber-card p-6">
                            <div class="h-48 bg-black mb-6 overflow-hidden border border-white/5">
                                <img src="${project.image || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800'}" class="w-full h-full object-cover" alt="${project.title}">
                            </div>
                            <h3 class="text-xl font-bold mb-3 text-[var(--secondary)]">${project.title}</h3>
                            <p class="text-sm text-gray-400 mb-6 font-medium leading-relaxed">${project.description}</p>
                            <div class="flex flex-wrap gap-2 mb-8">
                                ${(project.tags || []).slice(0, 3).map((tech: string) => `<span class="tag">${tech}</span>`).join('')}
                            </div>
                            <a href="${project.url || '#'}" class="cyber-button text-[10px] w-full block text-center">INIT_DEPLOYMENT</a>
                        </div>
                    `).join('')}
                </div>
            </section>

            <!-- Skills & Levels -->
            <section id="skills" class="mb-40">
                <h2 class="text-4xl font-black mb-16 italic text-right underline decoration-[var(--secondary)] decoration-8 underline-offset-8 text-white">TECHNICAL_SPEC</h2>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
                    ${skills.map((skill: any) => `
                        <div class="border border-white/10 p-6 relative group overflow-hidden">
                            <div class="absolute inset-0 bg-[var(--primary)] opacity-0 group-hover:opacity-10 transition-all"></div>
                            <div class="text-[10px] font-bold text-[var(--primary)] mb-2 uppercase tracking-widest">${skill.category || 'SKILL'}</div>
                            <div class="text-lg font-bold glow-text">${skill.name}</div>
                        </div>
                    `).join('')}
                </div>
            </section>

            <!-- Exp & Edu -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-20 mb-40">
                <div>
                    <h2 class="text-3xl font-black mb-12 italic border-b-2 border-[var(--primary)] pb-4 inline-block text-white">HISTORY_LOG</h2>
                    <div class="space-y-12">
                        ${experience.map((exp: any) => `
                            <div class="border-l-2 border-[var(--primary)] pl-6">
                                <div class="text-[var(--primary)] font-bold text-xs mb-1">${exp.startDate} - ${exp.endDate || 'Now'}</div>
                                <div class="text-xl font-bold glow-text">${exp.role}</div>
                                <div class="text-[var(--secondary)] font-bold text-sm uppercase mb-3">${exp.company}</div>
                                <p class="text-gray-400 text-sm leading-relaxed">${exp.description || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div>
                    <h2 class="text-3xl font-black mb-12 italic border-b-2 border-[var(--secondary)] pb-4 inline-block text-white">ED_ENCRYPTION</h2>
                    <div class="space-y-12">
                        ${education.map((edu: any) => `
                            <div class="border-l-2 border-[var(--secondary)] pl-6">
                                <div class="text-[var(--secondary)] font-bold text-xs mb-1">${edu.startDate} - ${edu.endDate || 'Now'}</div>
                                <div class="text-xl font-bold glow-text">${edu.institution}</div>
                                <div class="text-white font-bold text-sm uppercase mb-3">${edu.degree}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Awards -->
            ${awards.length > 0 ? `
                <section class="mb-40 p-12 bg-[var(--accent)]/30 border-2 border-dashed border-[var(--primary)]">
                    <h2 class="text-2xl font-black mb-12 glow-text">AWARDS_&_ACHIEVEMENTS</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        ${awards.map((a: any) => `
                            <div class="flex gap-4 items-center border border-white/5 p-4 bg-black/40">
                                <div class="text-[var(--primary)] text-2xl"><i class="fas fa-microchip"></i></div>
                                <div>
                                    <div class="font-bold text-white uppercase text-sm">${a.name}</div>
                                    <div class="text-[10px] text-[var(--secondary)] mt-1">${a.issuer.toUpperCase()} // ${a.date}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </section>
            ` : ''}

            <!-- Testimonials -->
            ${testimonials.length > 0 ? `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-40">
                    ${testimonials.map((t: any) => `
                        <div class="cyber-card p-10 relative">
                            <div class="absolute top-4 right-6 text-4xl opacity-10 text-[var(--primary)]"><i class="fas fa-quote-right"></i></div>
                            <p class="text-gray-300 italic mb-8 leading-relaxed">"${t.text}"</p>
                            <div class="flex items-center gap-4">
                                <div class="w-12 h-12 bg-[var(--primary)] flex items-center justify-center font-black text-xl italic shadow-[4px_4px_0_var(--secondary)]">
                                    ${t.name.charAt(0)}
                                </div>
                                <div>
                                    <div class="font-bold glow-text">${t.name}</div>
                                    <div class="text-[10px] text-[var(--secondary)] font-bold uppercase">${t.role}</div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Contact -->
            <section id="contact" class="text-center py-20 border-y-2 border-white/5 bg-black/40">
                <h2 class="text-6xl md:text-8xl font-black mb-12 italic glow-text tracking-tighter text-white">ESTABLISH_LINK</h2>
                <div class="flex flex-wrap justify-center gap-12">
                    <a href="mailto:${contactLinks.email}" class="group text-center text-white no-underline">
                        <div class="w-20 h-20 bg-black border-2 border-[var(--primary)] flex items-center justify-center text-2xl mb-4 group-hover:bg-[var(--primary)] group-hover:text-white transition-all shadow-[6px_6px_0_var(--secondary)]">
                            <i class="fas fa-envelope"></i>
                        </div>
                        <div class="text-[10px] font-black uppercase tracking-widest text-[var(--primary)]">EMAIL</div>
                    </a>
                    ${contactLinks.phone ? `
                    <a href="tel:${contactLinks.phone}" class="group text-center text-white no-underline">
                        <div class="w-20 h-20 bg-black border-2 border-[var(--primary)] flex items-center justify-center text-2xl mb-4 group-hover:bg-[var(--primary)] group-hover:text-white transition-all shadow-[6px_6px_0_var(--secondary)]">
                            <i class="fas fa-phone"></i>
                        </div>
                        <div class="text-[10px] font-black uppercase tracking-widest text-[var(--primary)]">PHONE</div>
                    </a>
                    `: ''}
                </div>
            </section>
        </main>

        <footer class="p-20 text-center relative z-10 border-t border-white/5">
            <div class="text-[8px] font-bold text-gray-500 uppercase tracking-[1em] mb-4">SYSTEM_STATUS: ONLINE // SECURITY: NULL</div>
            <div class="text-[var(--primary)] font-black text-xs">&copy; ${new Date().getFullYear()} ${name.toUpperCase()}</div>
        </footer>
    </body>
    </html>
  `;
};
