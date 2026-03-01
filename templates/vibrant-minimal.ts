export const vibrantMinimalTemplate = (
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
    const safeName = name || 'Minimal Creative';
    const primary = "#4F46E5"; // Indigo
    const secondary = "#10B981"; // Emerald
    const accent = "#F59E0B"; // Amber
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
      Template: Vibrant Minimal
    -->
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${safeName} | Vibrant Minimal</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;1,700&display=swap" rel="stylesheet">
        <style>
            :root {
                --primary: ${primary};
                --secondary: ${secondary};
            }
            body {
                font-family: 'Plus Jakarta Sans', sans-serif;
                background-color: #ffffff;
                color: #1e293b;
                margin: 0;
            }
            h1, h2, h3, .font-serif {
                font-family: 'Playfair Display', serif;
            }

            /* Minimal Preloader */
            #preloader {
                position: fixed;
                inset: 0;
                background: #fff;
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                transition: transform 1s cubic-bezier(1, 0, 0, 1);
            }
            .dot-container {
                display: flex;
                gap: 8px;
            }
            .dot {
                width: 12px;
                height: 12px;
                background: var(--primary);
                border-radius: 50%;
                animation: pulse 1.5s infinite;
            }
            .dot:nth-child(2) { animation-delay: 0.2s; background: var(--secondary); }
            .dot:nth-child(3) { animation-delay: 0.4s; background: ${accent}; }
            @keyframes pulse {
                0%, 100% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.5); opacity: 0.5; }
            }

            /* Reveal Animations */
            .reveal {
                opacity: 0;
                transform: translateY(20px);
                transition: all 0.8s cubic-bezier(0.22, 1, 0.36, 1);
            }
            .reveal.active {
                opacity: 1;
                transform: translateY(0);
            }
            .stagger-1 { transition-delay: 0.1s; }
            .stagger-2 { transition-delay: 0.2s; }
            .stagger-3 { transition-delay: 0.3s; }

            .soft-card {
                background: #ffffff;
                border-radius: 2rem;
                box-shadow: 0 10px 40px -10px rgba(0,0,0,0.05);
                border: 1px solid rgba(0,0,0,0.03);
                transition: all 0.3s ease;
            }
            .soft-card:hover {
                box-shadow: 0 20px 50px -10px rgba(0,0,0,0.1);
                border-color: var(--primary)20;
            }

            .image-hover {
                overflow: hidden;
                border-radius: 1.5rem;
            }
            .image-hover img {
                transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
            }
            .image-hover:hover img {
                transform: scale(1.05);
            }

            .nav-link {
                position: relative;
                color: #64748b;
                transition: color 0.3s ease;
            }
            .nav-link:hover { color: var(--primary); }
            .nav-link::after {
                content: '';
                position: absolute;
                bottom: -4px;
                left: 0;
                width: 0;
                height: 2px;
                background: var(--primary);
                transition: width 0.3s ease;
            }
            .nav-link:hover::after { width: 100%; }

            /* Mobile Menu */
            #mobile-menu {
                transition: opacity 0.3s ease, transform 0.3s ease;
                opacity: 0;
                pointer-events: none;
                transform: translateY(-10px);
            }
            #mobile-menu.open {
                opacity: 1;
                pointer-events: auto;
                transform: translateY(0);
            }

            .vibrant-gradient {
                background: linear-gradient(135deg, var(--primary), #818cf8);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }

            @media (max-width: 768px) {
                .hero-text { font-size: 3rem; }
            }
        </style>
    </head>
    <body class="selection:bg-indigo-100 selection:text-indigo-600">
        <div id="preloader">
            <div class="dot-container">
                <div class="dot"></div>
                <div class="dot"></div>
                <div class="dot"></div>
            </div>
        </div>

        <nav class="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md">
            <div class="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center relative">
                <div class="text-xl font-extrabold flex items-center gap-2">
                    <span class="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs italic">V</span>
                    ${safeName.split(' ')[0]}<span class="text-indigo-600">.</span>
                </div>
                
                <!-- Desktop Menu -->
                <div class="hidden md:flex gap-10 items-center">
                    <a href="#about" class="nav-link text-sm font-semibold no-underline">Intro</a>
                    <a href="#projects" class="nav-link text-sm font-semibold no-underline">Works</a>
                    <a href="#experience" class="nav-link text-sm font-semibold no-underline">Life</a>
                    <a href="#contact" class="px-6 py-2.5 bg-indigo-600 text-white text-sm font-bold rounded-full hover:bg-slate-900 transition-all shadow-lg shadow-indigo-100 no-underline">Let's talk</a>
                </div>

                <!-- Mobile Menu Button -->
                <button id="menu-btn" class="w-10 h-10 flex items-center justify-center text-slate-900 md:hidden bg-slate-100 rounded-full">
                    <i class="fas fa-bars"></i>
                </button>

                <!-- Mobile Dropdown -->
                <div id="mobile-menu" class="absolute top-24 left-6 right-6 bg-white rounded-3xl shadow-2xl p-6 border border-slate-100 flex flex-col gap-4 text-center">
                     <a href="#about" class="py-3 text-slate-600 font-bold hover:text-indigo-600 mobile-link no-underline">Intro</a>
                     <a href="#projects" class="py-3 text-slate-600 font-bold hover:text-indigo-600 mobile-link no-underline">Works</a>
                     <a href="#experience" class="py-3 text-slate-600 font-bold hover:text-indigo-600 mobile-link no-underline">Life</a>
                     <a href="#contact" class="py-3 bg-indigo-50 text-indigo-600 font-bold rounded-xl mobile-link no-underline">Let's talk</a>
                </div>
            </div>
        </nav>

        <main class="overflow-hidden">
            <!-- Hero -->
            <section id="about" class="pt-40 pb-24 px-6">
                <div class="max-w-6xl mx-auto flex flex-col items-center text-center">
                    <div class="reveal px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-[11px] font-bold uppercase tracking-widest mb-8">
                        Crafting digital joy
                    </div>
                    <h1 class="hero-text text-5xl md:text-8xl font-bold text-slate-900 leading-[1.1] mb-8 reveal stagger-1">
                        Designing the future with <span class="vibrant-gradient font-serif italic">vibrant simplicity.</span>
                    </h1>
                    <p class="text-lg md:text-xl text-slate-500 max-w-2xl leading-relaxed mb-12 reveal stagger-2">
                        ${about || 'Student by day, digital craftsman by choice. I build interfaces that breathe and systems that solve problems.'}
                    </p>
                    <div class="flex flex-wrap gap-4 justify-center reveal stagger-3">
                         ${Object.entries(socialLinks || {}).map(([platform, url]) => url ? `
                            <a href="${url}" target="_blank" class="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-100 transition-all no-underline text-xl">
                                <i class="${getSocialIconClass(platform)}"></i>
                            </a>
                        ` : '').join('')}
                    </div>
                </div>
            </section>

            <!-- Projects -->
            ${projects && projects.length > 0 && projects[0].title ? `
            <section id="projects" class="py-24 px-6 bg-slate-50">
                <div class="max-w-6xl mx-auto">
                    <div class="flex items-center justify-between mb-20">
                        <h2 class="text-4xl md:text-5xl font-bold text-slate-900">Portfolio Highlights</h2>
                        <div class="w-24 h-1.5 bg-indigo-600 rounded-full"></div>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
                        ${projects.map((project: any, i: number) => `
                            <div class="reveal group h-full">
                                <div class="soft-card p-4 md:p-6 flex flex-col h-full bg-white">
                                    ${project.image ? `
                                    <div class="image-hover aspect-video mb-8">
                                        <img src="${project.image}" class="w-full h-full object-cover">
                                    </div>
                                    ` : ''}
                                    <div class="px-4 pb-4 flex-1 flex flex-col">
                                        <div class="flex gap-2 mb-6 flex-wrap">
                                            ${(project.tags || []).map((t: string) => `<span class="bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase py-1 px-3 rounded-md">${t}</span>`).join('')}
                                        </div>
                                        <h3 class="text-2xl font-bold text-slate-900 mb-4">${project.title}</h3>
                                        <p class="text-slate-500 leading-relaxed mb-8 flex-1">${project.description}</p>
                                        ${project.url ? `<a href="${project.url}" target="_blank" class="text-indigo-600 font-bold text-sm inline-flex items-center gap-2 no-underline hover:translate-x-1 transition-transform">Vist Project <i class="fas fa-external-link-alt text-xs"></i></a>` : ''}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Experience -->
            ${experience && experience.length > 0 && experience[0].role ? `
            <section id="experience" class="py-24 px-6">
                <div class="max-w-4xl mx-auto">
                    <h2 class="text-4xl font-bold text-center text-slate-900 mb-20 font-serif italic italic underline decoration-secondary decoration-4 underline-offset-8">Life So Far</h2>
                    <div class="space-y-12">
                        ${experience.map((exp: any, i: number) => `
                            <div class="reveal flex flex-col md:flex-row gap-8 md:gap-16 border-b border-slate-100 pb-12 last:border-0 items-start">
                                <div class="w-24 shrink-0 font-bold text-indigo-600">${formatYear(exp.startDate)} — ${exp.endDate ? formatYear(exp.endDate) : 'Now'}</div>
                                <div class="flex-1">
                                    <h3 class="text-2xl font-extrabold text-slate-900 mb-2">${exp.role}</h3>
                                    <p class="text-secondary font-bold text-[11px] uppercase tracking-widest mb-6">${exp.company}</p>
                                    <p class="text-slate-500 leading-relaxed">${exp.description || ''}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Skills Grid -->
            ${skills && skills.length > 0 ? `
            <section class="py-24 px-6 bg-slate-900 text-white">
                <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 class="text-4xl md:text-6xl font-bold mb-8">My technical weaponry.</h2>
                        <p class="text-slate-400 text-lg">A growing list of tools and technologies I use to bring ideas to life.</p>
                    </div>
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-6">
                        ${skills.map(s => `
                            <div class="reveal p-6 rounded-3xl bg-white/5 border border-white/10 text-center hover:bg-white/10 transition-all group">
                                <div class="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                    <i class="fas fa-bolt"></i>
                                </div>
                                <div class="text-sm font-bold uppercase tracking-widest">${s.name}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Mixed Blocks (Education, Awards, Certs) -->
            <section class="py-24 px-6">
                <div class="max-w-6xl mx-auto">
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        <!-- Education -->
                        ${education.length > 0 ? `
                        <div class="lg:col-span-12">
                            <h2 class="text-3xl font-bold mb-12 flex items-center gap-4">
                                <span class="w-12 h-1 bg-indigo-600 rounded-full"></span>
                                Academic Journey
                            </h2>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                                ${education.map(edu => `
                                    <div class="reveal soft-card p-10">
                                         <div class="text-indigo-600 font-bold text-xs mb-4">${formatYear(edu.startDate)} — ${formatYear(edu.endDate) || 'Now'}</div>
                                         <h3 class="text-xl font-bold text-slate-900 mb-2">${edu.degree}</h3>
                                         <p class="text-slate-500 font-medium mb-4">${edu.institution}</p>
                                         <p class="text-sm text-slate-400 leading-relaxed">${edu.description || ''}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        ` : ''}

                        <!-- Awards & Distinctions -->
                        ${awards.length > 0 ? `
                        <div class="lg:col-span-6">
                            <h2 class="text-3xl font-bold mb-12">Recognitions</h2>
                            <div class="space-y-6">
                                ${awards.map(a => `
                                    <div class="reveal p-6 border-l-4 border-indigo-600 bg-indigo-50/50 rounded-r-2xl">
                                        <div class="text-xs text-slate-400 font-bold mb-2">${formatYear(a.date)}</div>
                                        <h4 class="font-bold text-slate-900 mb-1">${a.name}</h4>
                                        <p class="text-xs text-slate-500 uppercase tracking-widest">${a.issuer}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        ` : ''}

                         <!-- Certifications & Languages -->
                         <div class="lg:col-span-6 space-y-16">
                            ${certifications.length > 0 ? `
                            <div>
                                <h2 class="text-3xl font-bold mb-12">Certificates</h2>
                                <div class="grid grid-cols-1 gap-4">
                                    ${certifications.map(c => `
                                        <div class="reveal flex gap-4 items-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                            <div class="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-indigo-600">
                                                <i class="fas fa-certificate"></i>
                                            </div>
                                            <div class="flex-1">
                                                <div class="text-[11px] font-bold text-slate-900 truncate">${c.name}</div>
                                                <div class="text-[9px] text-slate-400 font-bold uppercase">${c.issuer}</div>
                                            </div>
                                            ${c.url ? `<a href="${c.url}" target="_blank" class="text-slate-300 hover:text-indigo-600"><i class="fas fa-link"></i></a>` : ''}
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                            ` : ''}

                            ${languages.length > 0 ? `
                            <div>
                                <h2 class="text-3xl font-bold mb-12">Linguistic Toolkit</h2>
                                <div class="flex flex-wrap gap-3">
                                    ${languages.map(l => `
                                        <div class="reveal px-6 py-3 rounded-full bg-indigo-600 text-white font-bold text-xs shadow-lg shadow-indigo-100">
                                            ${l.name} <span class="opacity-50 ml-2 border-l border-white/30 pl-2">${l.proficiency}</span>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                            ` : ''}
                         </div>
                    </div>
                </div>
            </section>

            <!-- Testimonials -->
            ${testimonials.length > 0 && testimonials[0].text ? `
            <section class="py-24 px-6 bg-slate-50">
                <div class="max-w-6xl mx-auto">
                    <h2 class="text-4xl font-bold text-center text-slate-900 mb-20">Vouching for me.</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        ${testimonials.filter(t => t.text).map((t, i) => `
                            <div class="reveal soft-card p-10 bg-white">
                                <p class="text-slate-600 italic leading-relaxed mb-10 text-lg">"${t.text}"</p>
                                <div class="flex items-center gap-4">
                                    <div class="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400">
                                        ${t.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div class="text-sm font-bold text-slate-900">${t.name}</div>
                                        <div class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">${t.role}</div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Final CTA -->
            <section id="contact" class="py-40 px-6">
                <div class="max-w-4xl mx-auto text-center">
                    <h2 class="text-5xl md:text-8xl font-bold text-slate-900 mb-10 leading-tight">Drop a <span class="underline decoration-indigo-600 decoration-8 underline-offset-8">hello.</span></h2>
                    <p class="text-xl text-slate-500 mb-16">I'm always looking for new experiments and interesting projects to collaborate on.</p>
                    <a href="mailto:${contactLinks.email || ''}" class="reveal inline-flex items-center gap-4 bg-slate-900 text-white px-12 py-6 rounded-full font-bold text-xl hover:bg-indigo-600 transition-all shadow-2xl hover:scale-105 no-underline">
                        Send a Signal <i class="fas fa-paper-plane text-sm"></i>
                    </a>
                    
                    <div class="mt-20 flex justify-center gap-8 reveal stagger-2">
                        ${contactLinks.phone ? `<div class="text-slate-400 font-bold text-[11px] uppercase tracking-widest flex items-center gap-3"><i class="fas fa-phone text-indigo-600"></i> ${contactLinks.phone}</div>` : ''}
                        <div class="text-slate-400 font-bold text-[11px] uppercase tracking-widest flex items-center gap-3"><i class="fas fa-envelope text-indigo-600"></i> ${contactLinks.email || 'hello@world.com'}</div>
                    </div>
                </div>
            </section>
        </main>

        <footer class="py-16 border-t border-slate-100 px-6">
            <div class="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                 <div class="text-slate-400 text-[10px] font-bold uppercase tracking-[0.5em]">&copy; ${new Date().getFullYear()} ${safeName}</div>
                 <div class="flex gap-6">
                    ${Object.entries(socialLinks || {}).length > 0 ? Object.entries(socialLinks).map(([platform, url]) => url ? `
                        <a href="${url}" target="_blank" class="text-slate-400 hover:text-indigo-600 transition-all font-bold text-[10px] uppercase tracking-widest no-underline">${platform}</a>
                    ` : '').join('') : ''}
                 </div>
            </div>
        </footer>

        <script>
            // Preloader logic
            window.addEventListener('load', () => {
                setTimeout(() => {
                    document.getElementById('preloader').style.transform = 'translateY(-100%)';
                    setTimeout(() => {
                        document.getElementById('preloader').style.display = 'none';
                        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
                    }, 1000);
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
                    menuBtn.innerHTML = '<i class="fas fa-times"></i>';
                } else {
                    mobileMenu.classList.remove('open');
                    menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                }
            });

            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    isMenuOpen = false;
                    mobileMenu.classList.remove('open');
                    menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                });
            });
        </script>
    </body>
    </html>
  `;
};
