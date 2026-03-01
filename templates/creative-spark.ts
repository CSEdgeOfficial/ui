export const creativeSparkTemplate = (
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
    const safeName = name || 'Creative Mind';
    const getSocialIconClass = (platform: string) => {
        const key = platform.toLowerCase();
        if (key === 'github') return 'fab fa-github';
        if (key === 'linkedin') return 'fab fa-linkedin';
        if (key === 'twitter' || key === 'x' || key === 'x-twitter') return 'fab fa-x-twitter';
        if (key === 'instagram') return 'fab fa-instagram';
        if (key === 'website' || key === 'site' || key === 'portfolio') return 'fas fa-globe';
        return 'fas fa-link';
    };
    const primary = "#FF3366"; // Vibrant Pink
    const secondary = "#33FFCC"; // Bright Teal
    const accent = "#FFCC33"; // Sunny Yellow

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
      Template: Creative Spark
    -->
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${safeName} | Creative Spark</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;900&family=Bricolage+Grotesque:wght@300;500;800&display=swap" rel="stylesheet">
        <style>
            :root {
                --primary: ${primary};
                --secondary: ${secondary};
                --accent: ${accent};
            }
            body {
                font-family: 'Outfit', sans-serif;
                background-color: #050505;
                color: #ffffff;
                margin: 0;
                overflow-x: hidden;
            }
            h1, h2, h3, .font-display {
                font-family: 'Bricolage Grotesque', sans-serif;
            }
            
            /* Preloader */
            #preloader {
                position: fixed;
                inset: 0;
                background: #000;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                transition: opacity 0.8s cubic-bezier(0.19, 1, 0.22, 1);
            }
            .loader-bar {
                width: 200px;
                height: 2px;
                background: rgba(255,255,255,0.1);
                position: relative;
                overflow: hidden;
                border-radius: 4px;
            }
            .loader-progress {
                position: absolute;
                inset: 0;
                background: var(--primary);
                width: 0%;
                animation: load 2.5s cubic-bezier(0.19, 1, 0.22, 1) forwards;
            }
            @keyframes load {
                0% { width: 0%; }
                100% { width: 100%; }
            }

            /* Animations */
            .reveal {
                opacity: 0;
                transform: translateY(30px);
                transition: opacity 1s cubic-bezier(0.19, 1, 0.22, 1), transform 1s cubic-bezier(0.19, 1, 0.22, 1);
            }
            .reveal.active {
                opacity: 1;
                transform: translateY(0);
            }

            .glass-card {
                background: rgba(255, 255, 255, 0.03);
                backdrop-filter: blur(12px);
                border: 1px solid rgba(255, 255, 255, 0.05);
                transition: all 0.4s ease;
            }
            .glass-card:hover {
                background: rgba(255, 255, 255, 0.06);
                border-color: rgba(255, 255, 255, 0.1);
            }

            .text-outline {
                -webkit-text-stroke: 1px rgba(255, 255, 255, 0.2);
                color: transparent;
            }
            
            .spark-btn {
                position: relative;
                overflow: hidden;
                transition: all 0.3s ease;
            }
            .spark-btn::after {
                content: '';
                position: absolute;
                inset: 0;
                background: linear-gradient(45deg, transparent, rgba(255,255,255,0.4), transparent);
                transform: translateX(-100%);
                transition: 0.6s;
            }
            .spark-btn:hover::after {
                transform: translateX(100%);
            }

            /* Mobile Menu */
            #mobile-menu {
                transition: transform 0.4s cubic-bezier(0.19, 1, 0.22, 1);
                transform: translateX(100%);
            }
            #mobile-menu.open {
                transform: translateX(0);
            }

            ::selection {
                background: var(--primary);
                color: white;
            }
        </style>
    </head>
    <body class="selection:bg-pink-500">
        <div id="preloader">
            <div class="font-display text-4xl font-extrabold mb-6 tracking-tighter">SPARK.</div>
            <div class="loader-bar">
                <div class="loader-progress"></div>
            </div>
            <div class="mt-4 text-[10px] font-bold uppercase tracking-[0.3em] opacity-40">Igniting Creation</div>
        </div>

        <nav class="fixed top-0 left-0 w-full z-40 bg-black/80 backdrop-blur-md border-b border-white/5">
            <div class="max-w-6xl mx-auto h-20 px-6 flex justify-between items-center">
                <div class="font-display text-2xl font-black tracking-tighter italic text-white flex items-center gap-2">
                    <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-violet-600 flex items-center justify-center text-xs">S</div>
                    ${safeName.split(' ')[0]}
                </div>
                <div class="hidden md:flex gap-10 text-[11px] font-bold uppercase tracking-widest text-gray-400">
                    <a href="#about" class="hover:text-white transition-colors no-underline">Vibe</a>
                    <a href="#projects" class="hover:text-white transition-colors no-underline">Manifesto</a>
                    <a href="#experience" class="hover:text-white transition-colors no-underline">Evolution</a>
                    <a href="#contact" class="hover:text-white transition-colors no-underline">Connect</a>
                </div>
                <button id="menu-btn" class="w-10 h-10 flex flex-col justify-center items-end gap-1.5 md:hidden z-50 relative">
                    <div class="w-8 h-[2px] bg-white transition-all"></div>
                    <div class="w-5 h-[2px] bg-white transition-all"></div>
                </button>
            </div>
        </nav>

        <!-- Mobile Menu Overlay -->
        <div id="mobile-menu" class="fixed inset-0 bg-black z-40 flex flex-col justify-center items-center gap-8 md:hidden">
            <a href="#about" class="text-3xl font-black uppercase tracking-tighter hover:text-pink-500 transition-colors mobile-link">Vibe</a>
            <a href="#projects" class="text-3xl font-black uppercase tracking-tighter hover:text-pink-500 transition-colors mobile-link">Manifesto</a>
            <a href="#experience" class="text-3xl font-black uppercase tracking-tighter hover:text-pink-500 transition-colors mobile-link">Evolution</a>
            <a href="#contact" class="text-3xl font-black uppercase tracking-tighter hover:text-pink-500 transition-colors mobile-link">Connect</a>
        </div>

        <main class="max-w-6xl mx-auto relative z-10 px-6 pt-20">
            <!-- Hero -->
            <section id="about" class="min-h-[90vh] flex flex-col justify-center py-20 relative">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest mb-8">
                            <span class="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></span>
                            Live Creative Vision
                        </div>
                        <h1 class="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter font-display mb-8">
                            Sparking<br>
                            <span class="text-pink-500 italic">Digital Chaos.</span>
                        </h1>
                        <p class="text-lg md:text-xl font-light leading-relaxed text-gray-400 mb-10 max-w-lg">
                           ${about || 'A creative engineering playground where code meets experimental aesthetics to build the impossible.'}
                        </p>
                        <div class="flex flex-wrap gap-6">
                            <a href="#projects" class="spark-btn px-8 py-4 bg-white text-black font-black rounded-xl hover:bg-pink-500 hover:text-white transition-all text-sm uppercase no-underline">Browse Works</a>
                            <div class="flex items-center gap-4">
                                ${Object.entries(socialLinks || {}).length > 0 ? Object.entries(socialLinks).map(([platform, url]) => url ? `
                                    <a href="${url}" target="_blank" class="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all text-lg no-underline">
                                        <i class="${getSocialIconClass(platform)}"></i>
                                    </a>
                                ` : '').join('') : ''}
                            </div>
                        </div>
                    </div>
                    <div class="relative flex justify-center lg:justify-end">
                        <div class="relative w-full max-w-md aspect-square rounded-[2rem] bg-gradient-to-tr from-pink-500 to-violet-600 p-1 overflow-hidden shadow-2xl shadow-pink-900/20">
                             <img src="${image || `https://ui-avatars.com/api/?name=${encodeURIComponent(safeName)}&background=ff3366&color=fff&size=512`}" class="w-full h-full object-cover rounded-[1.8rem]" alt="${safeName}">
                        </div>
                    </div>
                </div>
            </section>

            <!-- Projects -->
            ${projects && projects.length > 0 && projects[0].title ? `
            <section id="projects" class="py-24">
                <div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div>
                        <h2 class="text-4xl md:text-6xl font-black font-display tracking-tight leading-none mb-4">MANIFESTO</h2>
                        <p class="text-gray-500 font-medium text-sm uppercase tracking-widest italic">A collection of digital disruptions</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                    ${projects.map((project: any, i: number) => `
                        <div class="reveal group">
                            <div class="glass-card rounded-3xl overflow-hidden p-3 bg-[#0a0a0a]">
                                ${project.image ? `
                                <div class="relative aspect-video rounded-2xl overflow-hidden mb-6">
                                    <img src="${project.image}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                                </div>
                                ` : ''}
                                <div class="px-3 pb-3 text-white">
                                    <div class="flex flex-wrap gap-2 mb-4">
                                        ${(project.tags || ['Experimental']).map((t: string) => `<span class="px-2 py-1 rounded bg-pink-500/10 text-pink-400 text-[9px] font-bold uppercase tracking-widest">${t}</span>`).join('')}
                                    </div>
                                    <h3 class="text-2xl font-bold font-display mb-3">${project.title}</h3>
                                    <p class="text-gray-400 text-base leading-relaxed mb-6 line-clamp-3">${project.description}</p>
                                    ${project.url ? `<a href="${project.url}" target="_blank" class="inline-block text-white border-b border-pink-500 pb-0.5 text-xs font-bold uppercase tracking-widest hover:text-pink-500 transition-colors no-underline">View Project</a>` : ''}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>
            ` : ''}

            <!-- Experience / Evolution -->
            ${experience && experience.length > 0 && experience[0].role ? `
            <section id="experience" class="py-24 border-t border-white/5">
                <div class="max-w-3xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-black font-display tracking-tighter mb-4">THE EVOLUTION</h2>
                        <p class="text-gray-500 uppercase tracking-[0.2em] font-bold text-xs">Transforming over time</p>
                    </div>
                    
                    <div class="space-y-8">
                        ${experience.map((exp: any, i: number) => `
                            <div class="reveal glass-card rounded-2xl p-8 flex flex-col md:flex-row gap-8 items-start hover:bg-white/5 transition-colors">
                                <div class="shrink-0 w-24 pt-1">
                                     <div class="text-xl font-black font-display text-white">${formatYear(exp.startDate)}</div>
                                     <div class="text-[10px] font-bold text-pink-500 uppercase tracking-widest mt-1">${exp.endDate ? formatYear(exp.endDate) : 'Today'}</div>
                                </div>
                                <div class="flex-1">
                                    <h3 class="text-2xl font-bold font-display mb-1 text-white">${exp.role}</h3>
                                    <div class="text-gray-400 font-bold text-xs mb-4">${exp.company}</div>
                                    <p class="text-gray-400 leading-relaxed text-sm">${exp.description || ''}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Skills / Toolkit -->
            ${skills && skills.length > 0 ? `
            <section class="py-24 border-t border-white/5">
                <div class="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                    <div class="md:col-span-4">
                       <h2 class="text-5xl font-black font-display tracking-tighter leading-none mb-6">THE<br><span class="text-pink-500">TOOLKIT</span></h2>
                       <p class="text-gray-400 text-lg font-light">The technical weaponry used to forge digital experiences.</p>
                    </div>
                    <div class="md:col-span-8">
                        <div class="flex flex-wrap gap-3">
                            ${skills.map(s => `
                                <div class="reveal px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-sm font-display hover:bg-pink-500 hover:border-pink-500 transition-all cursor-default">
                                    ${s.name}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Education -->
            ${education && education.length > 0 && education[0].degree ? `
            <section class="py-32 border-t border-white/5">
                <h2 class="text-5xl md:text-7xl font-black font-display tracking-tighter mb-20 text-center">FORMATION<span class="text-pink-500">.</span></h2>
                
                <div class="max-w-4xl mx-auto space-y-4">
                     ${education.map((edu, i) => `
                        <div class="reveal group relative">
                            <div class="p-8 md:p-10 rounded-3xl bg-black border border-white/10 hover:border-pink-500 transition-all duration-500 hover:bg-white/5 flex flex-col md:flex-row gap-8 md:items-center">
                                <div class="shrink-0 flex flex-col items-start md:items-center gap-2 md:w-32">
                                     <div class="text-4xl font-black font-display text-white/20 group-hover:text-pink-500 transition-colors">${formatYear(edu.endDate) || 'Now'}</div>
                                     <div class="h-px w-12 bg-white/20 group-hover:bg-pink-500/50 transition-colors"></div>
                                     <div class="text-xs font-bold text-gray-500 uppercase tracking-widest">${formatYear(edu.startDate)}</div>
                                </div>
                                
                                <div class="flex-1 border-l border-white/10 pl-8 md:pl-12">
                                    <h3 class="text-3xl font-bold font-display text-white mb-2 group-hover:translate-x-2 transition-transform">${edu.degree}</h3>
                                    <div class="inline-block px-3 py-1 rounded-full bg-white/5 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 group-hover:bg-pink-500 group-hover:text-white transition-colors">${edu.institution}</div>
                                    <p class="text-gray-400 leading-relaxed text-sm max-w-xl group-hover:text-gray-300">${edu.description || ''}</p>
                                </div>
                                
                                <div class="hidden md:block absolute right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-4 transition-all duration-300">
                                    <i class="fas fa-arrow-right text-pink-500 text-xl"></i>
                                </div>
                            </div>
                        </div>
                     `).join('')}
                </div>
            </section>
            ` : ''}

            <!-- Testimonials & Awards -->
            ${(testimonials.length > 0 || awards.length > 0 || certifications.length > 0 || languages.length > 0) ? `
            <section class="py-24 border-t border-white/5">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-20">
                    ${testimonials.length > 0 ? `
                    <div class="lg:col-span-7 space-y-12">
                        <h2 class="text-sm font-black uppercase tracking-[0.3em] text-pink-500 mb-8">Vouching</h2>
                        ${testimonials.filter(t => t.text).map((t, i) => `
                            <div class="reveal group relative pl-8 border-l-2 border-white/10 hover:border-pink-500 transition-colors">
                                <p class="text-xl md:text-2xl font-light italic text-gray-300 leading-relaxed mb-6">"${t.text}"</p>
                                <div>
                                    <div class="text-lg font-bold font-display text-white">${t.name}</div>
                                    <div class="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">${t.role} @ ${t.company || 'Studio'}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    ` : ''}

                    <div class="lg:col-span-5 space-y-16 pt-1">
                        ${awards.length > 0 ? `
                        <div>
                            <h3 class="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-8">Recognition</h3>
                            <div class="space-y-6">
                                ${awards.map(a => `
                                    <div class="reveal flex gap-6 items-center border-b border-white/5 pb-6 group">
                                         <div class="text-xl font-black font-display text-white/20 group-hover:text-pink-500 transition-colors">${formatYear(a.date)}</div>
                                         <div>
                                            <h4 class="text-lg font-bold font-display text-white">${a.name}</h4>
                                            <p class="text-[10px] text-gray-500 font-bold uppercase mt-0.5 tracking-widest">${a.issuer}</p>
                                         </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        ` : ''}

                        ${languages.length > 0 ? `
                         <div>
                            <h3 class="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-8">Lexicon</h3>
                            <div class="flex flex-wrap gap-3">
                                ${languages.map(l => `
                                    <div class="px-4 py-2 rounded-lg bg-white/5 border border-white/10 group hover:border-pink-500 transition-all">
                                        <div class="text-sm font-bold font-display text-white">${l.name}</div>
                                        <div class="text-[8px] font-black uppercase tracking-widest text-gray-500 group-hover:text-pink-400 mt-0.5">${l.proficiency}</div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        ` : ''}
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Contact -->
            <section id="contact" class="py-32 relative text-center border-t border-white/5">
                <div class="max-w-4xl mx-auto px-4">
                    <h2 class="text-6xl md:text-9xl font-black font-display tracking-tighter leading-none mb-10">LET'S<br><span class="text-pink-500 italic">CREATE.</span></h2>
                    <p class="text-xl text-gray-400 font-light mb-12">Open for disruption, innovation, and intense collaborations.</p>
                    <div class="flex flex-col md:flex-row justify-center items-center gap-6">
                         <a href="mailto:${contactLinks.email || ''}" class="spark-btn w-full md:w-auto px-10 py-5 bg-white text-black font-black rounded-xl text-lg uppercase no-underline flex items-center justify-center gap-3">
                            <i class="fas fa-bolt text-pink-500"></i> ${contactLinks.email || 'ignition@spark.com'}
                         </a>
                    </div>
                </div>
            </section>
        </main>

        <footer class="py-12 border-t border-white/10 relative z-10 bg-black">
            <div class="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-white">
                <div class="font-display text-xl font-black tracking-tighter italic">SPARK<span class="text-pink-500">.</span></div>
                <div class="text-center font-bold text-[10px] uppercase tracking-[0.3em] text-gray-600">&copy; ${new Date().getFullYear()} ${safeName}</div>
                <div class="flex gap-6">
                     ${Object.entries(socialLinks || {}).length > 0 ? Object.entries(socialLinks).map(([platform, url]) => url ? `
                        <a href="${url}" target="_blank" class="text-gray-600 hover:text-white transition-all text-xs no-underline font-bold uppercase tracking-widest">${platform}</a>
                    ` : '').join('') : ''}
                </div>
            </div>
        </footer>

        <script>
            // Preloader logic
            window.addEventListener('load', () => {
                setTimeout(() => {
                    document.getElementById('preloader').style.opacity = '0';
                    setTimeout(() => {
                        document.getElementById('preloader').style.display = 'none';
                        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
                    }, 800);
                }, 1500);
            });

            // Reveal on Scroll
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            }, { threshold: 0.1 });

            // Mobile Menu Toggle
            const menuBtn = document.getElementById('menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            const mobileLinks = document.querySelectorAll('.mobile-link');
            let isMenuOpen = false;

            menuBtn.addEventListener('click', () => {
                isMenuOpen = !isMenuOpen;
                if (isMenuOpen) {
                    mobileMenu.classList.add('open');
                    menuBtn.innerHTML = '<div class="w-8 h-[2px] bg-white rotate-45 absolute transition-all"></div><div class="w-8 h-[2px] bg-white -rotate-45 absolute transition-all"></div>';
                } else {
                    mobileMenu.classList.remove('open');
                     menuBtn.innerHTML = '<div class="w-8 h-[2px] bg-white transition-all"></div><div class="w-5 h-[2px] bg-white transition-all"></div>';
                }
            });

            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    isMenuOpen = false;
                    mobileMenu.classList.remove('open');
                    menuBtn.innerHTML = '<div class="w-8 h-[2px] bg-white transition-all"></div><div class="w-5 h-[2px] bg-white transition-all"></div>';
                });
            });
        </script>
    </body>
    </html>
  `;
};
