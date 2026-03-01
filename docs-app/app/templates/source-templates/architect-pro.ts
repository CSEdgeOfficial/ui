export const architectProTemplate = (
    name: string = "",
    about: string = "",
    image: string | null = null,
    aboutImage: string | null = null,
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
    const safeName = name || 'User Name';
    const nameParts = safeName.split(' ');
    const firstName = nameParts[0] || 'Architect';
    const lastName = nameParts.slice(1).join(' ') || 'Portfolio';
    const getSocialIconClass = (platform: string) => {
        const key = platform.toLowerCase();
        if (key === 'github') return 'fab fa-github';
        if (key === 'linkedin') return 'fab fa-linkedin';
        if (key === 'twitter' || key === 'x' || key === 'x-twitter') return 'fab fa-x-twitter';
        if (key === 'instagram') return 'fab fa-instagram';
        if (key === 'website' || key === 'site' || key === 'portfolio') return 'fas fa-globe';
        return 'fas fa-link';
    };

    const formatYear = (dateStr: string) => {
        if (!dateStr) return '';
        const d = new Date(dateStr);
        return isNaN(d.getFullYear()) ? dateStr : d.getFullYear().toString();
    };

    return `
    <!DOCTYPE html>
    <!--
      Generated with CSEdge Portfolio Builder
      https://csedge.co
      Author: CSEdge - Empowering Developers Worldwide
      Template: Architect Professional
    -->
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${safeName} | Architectural Portfolio</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap" rel="stylesheet">
        <style>
            :root {
                --bg: #ffffff;
                --text: #000000;
                --accent: #b08d57;
                --muted: #666666;
            }
            body {
                font-family: 'Montserrat', sans-serif;
                background-color: var(--bg);
                color: var(--text);
                line-height: 1.6;
                margin: 0;
            }
            h1, h2, h3, h4, .serif {
                font-family: 'Cormorant Garamond', serif;
            }
            .section-number {
                font-size: 0.75rem;
                font-weight: 700;
                letter-spacing: 0.2em;
                color: var(--accent);
                display: block;
                margin-bottom: 1rem;
            }
            .grid-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 50;
                display: flex;
                justify-content: space-between;
                padding: 0 4vw;
            }
            .grid-line {
                width: 1px;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.05);
            }
            /* Fluid Typography */
            .hero-title {
                font-size: clamp(3.5rem, 12vw, 13rem);
                line-height: 0.85;
                font-weight: 300;
                letter-spacing: -0.02em;
            }
            .section-title {
                font-size: clamp(2.5rem, 8vw, 8rem);
                line-height: 1;
            }
            .project-image-wrapper {
                overflow: hidden;
                background-color: #f7f7f7;
            }
            .project-image-wrapper img {
                transition: transform 1.5s cubic-bezier(0.19, 1, 0.22, 1);
            }
            .project-card:hover img {
                transform: scale(1.03);
            }
            .link-underline {
                position: relative;
                padding-bottom: 2px;
                text-decoration: none;
                color: inherit;
            }
            .link-underline::after {
                content: '';
                position: absolute;
                bottom: 0;
                left: 0;
                width: 0;
                height: 1px;
                background-color: var(--text);
                transition: width 0.4s ease;
            }
            .link-underline:hover::after {
                width: 100%;
            }
            section {
                position: relative;
                z-index: 10;
                background-color: white;
            }
            .profile-blob {
                aspect-ratio: 1;
                background-color: #f0f0f0;
                overflow: hidden;
            }
            .profile-blob img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                filter: grayscale(0.2);
            }
            @media (max-width: 768px) {
                .grid-overlay { padding: 0 6vw; }
                .main-container { padding-left: 6vw; padding-right: 6vw; }
            }
        </style>
    </head>
    <body class="overflow-x-hidden">
        <div class="grid-overlay">
            <div class="grid-line"></div>
            <div class="grid-line hidden md:block"></div>
            <div class="grid-line hidden md:block"></div>
            <div class="grid-line hidden md:block"></div>
            <div class="grid-line"></div>
        </div>

        <nav class="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
            <div class="max-w-[92vw] mx-auto h-20 md:h-24 flex justify-between items-center text-black px-4 md:px-0">
                <div class="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] truncate max-w-[150px] md:max-w-none">${safeName}</div>
                <div class="hidden md:flex gap-8 lg:gap-16 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                    <a href="#about" class="hover:text-black transition-colors no-underline">About</a>
                    <a href="#projects" class="hover:text-black transition-colors no-underline">Portfolio</a>
                    <a href="#experience" class="hover:text-black transition-colors no-underline">Legacy</a>
                    <a href="#skills" class="hover:text-black transition-colors no-underline">Capability</a>
                    <a href="#contact" class="hover:text-black transition-colors no-underline">Contact</a>
                </div>
                <button id="menu-btn" class="md:hidden flex flex-col gap-1 w-6 items-end relative z-50">
                    <div class="w-full h-[2px] bg-black transition-all origin-right"></div>
                    <div class="w-2/3 h-[2px] bg-black transition-all origin-right"></div>
                </button>
            </div>
            
            <!-- Mobile Menu -->
            <div id="mobile-menu" class="fixed inset-0 bg-white z-40 flex flex-col justify-center items-center gap-8 md:hidden transition-transform duration-500 translate-x-full">
                <a href="#about" class="text-2xl font-black uppercase tracking-[0.2em] mobile-link">About</a>
                <a href="#projects" class="text-2xl font-black uppercase tracking-[0.2em] mobile-link">Portfolio</a>
                <a href="#experience" class="text-2xl font-black uppercase tracking-[0.2em] mobile-link">Legacy</a>
                <a href="#skills" class="text-2xl font-black uppercase tracking-[0.2em] mobile-link">Capability</a>
                <a href="#contact" class="text-2xl font-black uppercase tracking-[0.2em] mobile-link">Contact</a>
            </div>
        </nav>

        <main class="max-w-[92vw] mx-auto relative z-10 pt-20 md:pt-24 main-container">
            <!-- Hero / Portrait Section -->
            <section id="about" class="min-h-screen flex flex-col justify-center py-20 md:py-24">
                <div class="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 items-center">
                    <div class="md:col-span-8 lg:col-span-7">
                        <span class="section-number">IDENTITY</span>
                        <h1 class="hero-title serif mb-10 md:mb-12">
                            ${firstName}<br>
                            <span class="md:ml-24 italic">${lastName}</span>
                        </h1>
                        <p class="text-lg md:text-2xl font-light leading-relaxed text-gray-800 mb-10 md:mb-12 max-w-2xl">
                            ${about || 'Redefining the boundaries between form and function through a lens of spatial precision and strategic engineering.'}
                        </p>
                        <div class="flex flex-wrap gap-8 md:gap-12 text-[10px] font-black uppercase tracking-widest text-black">
                            ${Object.entries(socialLinks || {}).length > 0 ? Object.entries(socialLinks).map(([platform, url]) => url ? `
                                <a href="${url}" target="_blank" class="link-underline inline-flex items-center gap-2"><i class="${getSocialIconClass(platform)}"></i>${platform}</a>
                            ` : '').join('') : ''}
                        </div>
                    </div>
                    <div class="md:col-span-4 lg:col-span-4 lg:col-start-9 md:block">
                        <div class="profile-blob grayscale hover:grayscale-0 transition-all duration-700 shadow-xl md:shadow-none">
                             <img src="${image || `https://ui-avatars.com/api/?name=${encodeURIComponent(safeName)}&background=000&color=fff&size=512`}" alt="${safeName}">
                        </div>
                    </div>
                </div>
            </section>

            <!-- Projects -->
            ${projects && projects.length > 0 && (projects[0]?.title || projects[0]?.image) ? `
            <section id="projects" class="py-24 md:py-40 border-t border-gray-100">
                <div class="mb-20 md:mb-32">
                    <span class="section-number">COLLECTION</span>
                    <h2 class="section-title serif italic text-black">Selected Works</h2>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-20">
                    ${projects.filter(p => p.title || p.image).map((project: any, i: number) => `
                        <div class="md:col-span-${i % 3 === 0 ? '12' : '6'} project-card">
                            <a href="${project.url || '#'}" target="_blank" class="group block no-underline text-inherit">
                                ${project.image ? `
                                <div class="project-image-wrapper aspect-[16/9] mb-8 overflow-hidden bg-gray-50">
                                    <img src="${project.image}" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-transform duration-1000">
                                </div>
                                ` : ''}
                                <div class="flex justify-between items-start text-black">
                                    <div class="max-w-xl">
                                        <h3 class="text-2xl md:text-5xl serif mb-4">${project.title || 'Untitled Space'}</h3>
                                        <p class="text-sm text-gray-500 font-medium mb-8 leading-relaxed">${project.description || 'A detailed case study in spatial optimization and functional design.'}</p>
                                        <div class="flex flex-wrap gap-4">
                                            ${(project.tags || ['Design', 'Engineering']).map((t: string) => `<span class="text-[9px] font-black uppercase tracking-widest text-gray-400 border border-gray-100 px-3 py-1">${t}</span>`).join('')}
                                        </div>
                                    </div>
                                    <div class="text-[var(--accent)] text-xs font-bold pt-2">0${i + 1}</div>
                                </div>
                            </a>
                        </div>
                    `).join('')}
                </div>
            </section>
            ` : ''}

            <!-- Capabilities (Skills) -->
            ${skills && skills.length > 0 ? `
            <section id="skills" class="py-24 md:py-40 border-t border-gray-100">
                <div class="grid grid-cols-1 md:grid-cols-12 gap-12">
                    <div class="md:col-span-12 lg:col-span-4 mb-4 lg:mb-0">
                        <span class="section-number">CAPABILITY</span>
                        <h2 class="text-4xl md:text-7xl serif italic">Technical<br class="hidden lg:block"> Proficiency</h2>
                    </div>
                    <div class="md:col-span-12 lg:col-span-8">
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12 md:gap-y-16">
                            ${skills.map((skill: any) => `
                                <div class="border-b border-gray-100 pb-8">
                                    <div class="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--accent)] mb-4">${skill.category || 'EXPERT'}</div>
                                    <h3 class="text-xl md:text-2xl font-medium serif italic mb-2">${skill.name}</h3>
                                    <div class="w-full h-px bg-gray-100 relative overflow-hidden">
                                        <div class="absolute inset-0 bg-black" style="width: ${skill.level && skill.level.includes('%') ? skill.level : '85%'}"></div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Experience / Chronology -->
            ${experience && experience.length > 0 && experience[0]?.role ? `
            <section id="experience" class="py-24 md:py-40 border-t border-gray-100">
                <div class="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-20 text-black">
                    <div class="md:col-span-12 lg:col-span-4 mb-10 lg:mb-0">
                        <span class="section-number">CHRONOLOGY</span>
                        <h2 class="text-4xl md:text-7xl serif italic mb-8 md:mb-12">Professional<br class="hidden lg:block"> Timeline</h2>
                        <p class="text-sm text-gray-500 leading-relaxed max-w-xs italic">A career built on industrial precision and strategic design leadership.</p>
                    </div>
                    <div class="md:col-span-12 lg:col-span-8 space-y-16 md:space-y-24">
                        ${experience.map((exp: any, i: number) => `
                            <div class="flex flex-col md:flex-row gap-6 md:gap-12 md:items-start group">
                                <div class="w-full md:w-40 text-[var(--accent)] font-bold text-xs pt-1">${formatYear(exp.startDate)} — ${exp.endDate ? formatYear(exp.endDate) : 'PRESENT'}</div>
                                <div class="flex-1 md:border-l border-gray-100 md:pl-12 group-hover:border-black transition-colors duration-500">
                                    <h3 class="text-2xl md:text-4xl serif mb-4 italic capitalize">${exp.role}</h3>
                                    <div class="text-[10px] font-black uppercase tracking-[0.2em] mb-4 md:mb-6 text-gray-400 font-sans">${exp.company}</div>
                                    <p class="text-sm md:text-base text-gray-500 font-light leading-relaxed max-w-2xl">${exp.description || ''}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Formation / Education -->
            ${education && education.length > 0 && education[0]?.degree ? `
            <section id="education" class="py-24 md:py-40 border-t border-gray-100">
                <div class="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20">
                    <div class="md:col-span-12 lg:col-span-4 mb-4 lg:mb-0">
                        <span class="section-number">FORMATION</span>
                        <h2 class="text-4xl md:text-7xl serif italic">Academic<br class="hidden lg:block"> Background</h2>
                    </div>
                    <div class="md:col-span-12 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16">
                        ${education.map((edu: any) => `
                            <div class="mb-4">
                                <div class="text-[var(--accent)] font-bold text-[10px] mb-4">${formatYear(edu.startDate)} — ${formatYear(edu.endDate) || 'PRESENT'}</div>
                                <h3 class="text-2xl md:text-3xl serif italic mb-2">${edu.degree}</h3>
                                <div class="text-[10px] font-black uppercase tracking-widest text-gray-300 mb-4">${edu.institution}</div>
                                <p class="text-sm text-gray-500 font-light leading-relaxed">${edu.description || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Distinctions (Awards, Certs, Languages) -->
            ${(awards.length > 0 || certifications.length > 0 || languages.length > 0) ? `
            <section id="distinctions" class="py-24 md:py-40 border-t border-gray-100 text-black">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-y-24 lg:gap-x-20">
                    <div class="lg:col-span-4">
                        <span class="section-number">RECOGNITION</span>
                        <h2 class="text-4xl md:text-7xl serif italic">Awards &<br class="hidden lg:block"> Accreditations</h2>
                    </div>
                    <div class="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        ${awards.length > 0 ? `
                        <div class="space-y-12">
                            <span class="text-[9px] font-black uppercase tracking-[0.3em] text-[var(--accent)]">Honors</span>
                            <div class="space-y-10">
                                ${awards.map((a: any) => `
                                    <div class="border-b border-gray-50 pb-6 group">
                                        <div class="text-[10px] text-gray-400 font-bold mb-2">${formatYear(a.date)}</div>
                                        <h3 class="text-xl serif italic font-medium mb-1 group-hover:text-[var(--accent)] transition-colors">${a.name}</h3>
                                        <div class="text-[9px] font-bold text-gray-300 uppercase tracking-widest">${a.issuer}</div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        ` : ''}

                        ${certifications.length > 0 ? `
                        <div class="space-y-12">
                            <span class="text-[9px] font-black uppercase tracking-[0.3em] text-[var(--accent)]">Certificates</span>
                            <div class="space-y-8">
                                ${certifications.map((c: any) => `
                                    <div class="flex justify-between items-start gap-4 border-b border-gray-50 pb-6">
                                        <div>
                                            <h4 class="text-base font-bold uppercase tracking-widest leading-snug">${c.name}</h4>
                                            <div class="text-[9px] text-gray-300 font-black mt-1 tracking-[0.2em]">${c.issuer.toUpperCase()} / ${formatYear(c.date)}</div>
                                        </div>
                                        ${c.url ? `<a href="${c.url}" target="_blank" class="text-xs hover:text-[var(--accent)]"><i class="fas fa-external-link-alt"></i></a>` : ''}
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        ` : ''}

                        ${languages.length > 0 ? `
                        <div class="space-y-12">
                            <span class="text-[9px] font-black uppercase tracking-[0.3em] text-[var(--accent)]">Literacy</span>
                            <div class="grid grid-cols-1 gap-8">
                                ${languages.map((l: any) => `
                                    <div class="flex justify-between items-end border-b border-gray-50 pb-4">
                                        <div>
                                            <div class="text-sm font-bold uppercase tracking-widest">${l.name}</div>
                                            <div class="text-[8px] text-gray-300 font-black mt-1 tracking-[0.1em] uppercase">${l.proficiency}</div>
                                        </div>
                                        <div class="flex gap-1 mb-1">
                                            ${[1, 2, 3, 4, 5].map(circle => `
                                                <div class="w-1 h-1 rounded-full ${circle <= (l.proficiency.toLowerCase().includes('native') || l.proficiency.toLowerCase().includes('fluent') ? 5 : 3) ? 'bg-[var(--accent)]' : 'bg-gray-100'}"></div>
                                            `).join('')}
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        ` : ''}
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Testimonials (Evidence) -->
            ${testimonials && testimonials.length > 0 && testimonials[0].text ? `
            <section id="evidence" class="py-24 md:py-40 border-t border-gray-100 text-black">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-y-24 lg:gap-x-20">
                    <div class="lg:col-span-4">
                        <span class="section-number">EVIDENCE</span>
                        <h2 class="text-4xl md:text-7xl serif italic">Voices of<br class="hidden lg:block"> Verification</h2>
                    </div>
                    <div class="lg:col-span-8 space-y-24 md:space-y-32">
                        ${testimonials.filter(t => t.text).map((t: any) => `
                            <div class="group">
                                <p class="text-3xl md:text-5xl lg:text-6xl serif font-light leading-tight italic text-gray-800 mb-8 md:mb-12">"${t.text}"</p>
                                <div class="flex items-center gap-6">
                                    <div class="w-[1px] h-12 bg-black"></div>
                                    <div>
                                        <div class="text-[11px] font-black uppercase tracking-widest">${t.name}</div>
                                        <div class="text-[10px] text-gray-400 font-bold tracking-[0.1em] uppercase mt-1">${t.role} / ${t.company || 'PARTNER'}</div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Contact Section -->
            <section id="contact" class="py-32 md:py-60 border-t border-gray-100 flex flex-col items-center text-center text-black">
                <span class="section-number">DIALOGUE</span>
                <h2 class="section-title serif italic font-light tracking-tighter mb-16 md:mb-20">Inquire</h2>
                <div class="flex flex-col md:flex-row gap-12 md:gap-20 items-center">
                    <div class="text-center group">
                        <div class="text-[9px] font-black text-gray-300 uppercase tracking-[0.3em] mb-4">Direct Communication</div>
                        <a href="mailto:${contactLinks.email || ''}" class="text-xl md:text-3xl font-light link-underline text-black no-underline">${contactLinks.email || 'hello@csedge.co'}</a>
                    </div>
                    ${contactLinks.phone ? `
                        <div class="text-center">
                            <div class="text-[9px] font-black text-gray-300 uppercase tracking-[0.3em] mb-4">Telephonic Inquiry</div>
                            <div class="text-xl md:text-3xl font-light text-black">${contactLinks.phone}</div>
                        </div>
                    ` : ''}
                </div>
            </section>
        </main>

        <footer class="py-12 md:py-20 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-[9px] font-black uppercase tracking-[0.4em] text-gray-400 px-[4vw] bg-white relative z-20 text-center md:text-left gap-8 md:gap-0">
            <div>&copy; ${new Date().getFullYear()} ${safeName}</div>
            <div class="italic font-medium serif text-[11px] text-black">Precision-Engineered Aesthetic</div>
        </footer>
        <script>
            const menuBtn = document.getElementById('menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            const mobileLinks = document.querySelectorAll('.mobile-link');
            let isMenuOpen = false;

            menuBtn.addEventListener('click', () => {
                isMenuOpen = !isMenuOpen;
                const lines = menuBtn.children;
                if (isMenuOpen) {
                    mobileMenu.classList.remove('translate-x-full');
                    lines[0].style.transform = 'rotate(-45deg)';
                    lines[1].style.transform = 'rotate(45deg)';
                    lines[1].style.width = '100%';
                } else {
                    mobileMenu.classList.add('translate-x-full');
                    lines[0].style.transform = 'rotate(0)';
                    lines[1].style.transform = 'rotate(0)';
                    lines[1].style.width = '66%';
                }
            });

            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    isMenuOpen = false;
                    mobileMenu.classList.add('translate-x-full');
                    const lines = menuBtn.children;
                    lines[0].style.transform = 'rotate(0)';
                    lines[1].style.transform = 'rotate(0)';
                    lines[1].style.width = '66%';
                });
            });
        </script>
    </body>
    </html>
  `;
};
