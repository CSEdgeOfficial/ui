export const techNarrativeTemplate = (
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
    const primary = "#3b82f6"; // SaaS Blue
    const safeName = name || 'User';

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
      Template: Tech Narrative
    -->
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${safeName} | Product Showcase</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@400;600;700&display=swap" rel="stylesheet">
        <style>
            body {
                font-family: 'Inter', sans-serif;
                background-color: #f8fafc;
                color: #0f172a;
                margin: 0;
            }
            h1, h2, h3, .font-display {
                font-family: 'Outfit', sans-serif;
            }
            .nav-blur {
                backdrop-filter: blur(12px);
                background-color: rgba(255, 255, 255, 0.8);
            }
            .card-hover {
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }
            .card-hover:hover {
                transform: translateY(-4px);
                box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
            }
            .badge {
                background: linear-gradient(135deg, ${primary}10, ${primary}20);
                color: ${primary};
                border: 1px solid ${primary}30;
            }
            .gradient-text {
                background: linear-gradient(to right, ${primary}, #6366f1);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }
            .fade-in {
                animation: fadeIn 0.8s ease-out forwards;
            }
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .skill-pill {
                background: white;
                border: 1px solid #e2e8f0;
                padding: 0.5rem 1rem;
                border-radius: 1rem;
                font-size: 0.875rem;
                font-weight: 600;
                color: #475569;
                transition: all 0.3s ease;
            }
            .skill-pill:hover {
                border-color: ${primary};
                color: ${primary};
                transform: scale(1.05);
            }
            /* Fluid Typography */
            .hero-title {
                font-size: clamp(2.5rem, 8vw, 4.5rem);
            }
        </style>
    </head>
    <body class="selection:bg-blue-100 selection:text-blue-700">
        <nav class="fixed top-0 w-full z-50 nav-blur border-b border-slate-200/60">
            <div class="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center text-slate-900">
                <div class="text-xl font-bold tracking-tight truncate max-w-[150px]">${safeName.split(' ')[0]}<span class="text-blue-600">.</span></div>
                <div class="hidden md:flex gap-10 items-center">
                    <a href="#about" class="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors no-underline">Story</a>
                    <a href="#projects" class="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors no-underline">Work</a>
                    <a href="#experience" class="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors no-underline">Journey</a>
                    <a href="#skills" class="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors no-underline">Capability</a>
                    <a href="#contact" class="px-5 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-full hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 no-underline">Connect</a>
                </div>
                <button id="menu-btn" class="md:hidden flex flex-col gap-1 w-6 items-end relative z-50">
                    <div class="w-full h-[2px] bg-slate-900 transition-all origin-right"></div>
                    <div class="w-2/3 h-[2px] bg-slate-900 transition-all origin-right"></div>
                </button>
            </div>
            
             <!-- Mobile Menu -->
            <div id="mobile-menu" class="fixed inset-0 bg-white z-40 flex flex-col justify-center items-center gap-8 md:hidden transition-all duration-500 translate-x-full opacity-0">
                <a href="#about" class="text-2xl font-bold text-slate-900 mobile-link">Story</a>
                <a href="#projects" class="text-2xl font-bold text-slate-900 mobile-link">Work</a>
                <a href="#experience" class="text-2xl font-bold text-slate-900 mobile-link">Journey</a>
                <a href="#skills" class="text-2xl font-bold text-slate-900 mobile-link">Capability</a>
                <a href="#contact" class="text-2xl font-bold text-slate-900 mobile-link">Connect</a>
            </div>
            </div>
        </nav>

        <main class="fade-in">
            <!-- Hero -->
            <section id="about" class="pt-32 md:pt-40 pb-20 px-6 bg-transparent">
                <div class="max-w-6xl mx-auto text-center md:text-left flex flex-col md:flex-row items-center gap-12 md:gap-16">
                    <div class="flex-1">
                        <span class="badge px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 inline-block">Available for Partnership</span>
                        <h1 class="hero-title font-extrabold text-slate-900 leading-[1.1] mb-8">
                            Transforming ideas into <span class="gradient-text">digital narratives.</span>
                        </h1>
                        <p class="text-lg md:text-xl text-slate-500 max-w-xl leading-relaxed mb-10 mx-auto md:mx-0">
                            ${about || 'Building scalable systems and human-centric interfaces for the next generation of SaaS.'}
                        </p>
                        <div class="flex flex-wrap gap-4 justify-center md:justify-start">
                            <a href="#projects" class="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 no-underline">View Ecosystem</a>
                            <div class="flex gap-4 items-center md:ml-4">
                                ${Object.entries(socialLinks || {}).map(([platform, url]) => url ? `
                                    <a href="${url}" target="_blank" class="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:border-blue-600 hover:text-blue-600 transition-all no-underline">
                                        <i class="${platform.toLowerCase() === 'github' ? 'fab fa-github' : 'fab fa-linkedin'}"></i>
                                    </a>
                                ` : '').join('')}
                            </div>
                        </div>
                    </div>
                    <div class="w-full md:w-[450px] aspect-square relative px-4 md:px-0">
                        <div class="absolute -inset-4 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-[2.5rem] blur-2xl opacity-10 animate-pulse"></div>
                        <div class="relative w-full h-full bg-white rounded-[2rem] border border-slate-200 overflow-hidden p-2 md:p-3 shadow-2xl">
                            <img src="${image || `https://ui-avatars.com/api/?name=${encodeURIComponent(safeName)}&background=3b82f6&color=fff&size=512`}" class="w-full h-full object-cover rounded-[1.5rem]" alt="${safeName}">
                        </div>
                    </div>
                </div>
            </section>

            <!-- Skills Section (Infrastructure) -->
            ${skills && skills.length > 0 ? `
            <section id="skills" class="py-20 border-y border-slate-100 bg-slate-50/50">
                <div class="max-w-6xl mx-auto px-6 text-center">
                    <p class="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mb-12">Trusted Infrastructure & Core Capabilities</p>
                    <div class="flex flex-wrap justify-center items-center gap-4">
                        ${skills.map(s => `
                            <span class="skill-pill">${s.name}</span>
                        `).join('')}
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Projects -->
            ${projects && projects.length > 0 && (projects[0]?.title || projects[0]?.image) ? `
            <section id="projects" class="py-24 md:py-32 px-6">
                <div class="max-w-6xl mx-auto">
                    <div class="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 text-slate-900">
                        <div>
                            <h2 class="text-4xl md:text-5xl font-bold mb-6">Case Studies</h2>
                            <p class="text-slate-500 max-w-lg">A curated selection of solutions built with scalability and user patterns in mind.</p>
                        </div>
                        <div class="w-20 h-2 bg-blue-600 rounded-full hidden md:block"></div>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
                        ${projects.filter(p => p.title || p.image).map((project: any, i: number) => `
                            <div class="card-hover group cursor-pointer flex flex-col h-full">
                                <div class="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm h-full flex flex-col">
                                    ${project.image ? `
                                    <div class="h-60 md:h-72 overflow-hidden">
                                        <img src="${project.image}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                                    </div>
                                    ` : ''}
                                    <div class="p-8 md:p-10 flex-1 flex flex-col text-slate-900">
                                        <div class="flex flex-wrap gap-2 mb-6">
                                            ${(project.tags || ['Tech']).map((t: string) => `<span class="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-slate-100 text-slate-500 rounded-md">${t}</span>`).join('')}
                                        </div>
                                        <h3 class="text-2xl font-bold mb-4">${project.title || 'Inquiry Project'}</h3>
                                        <p class="text-slate-500 text-sm md:text-base leading-relaxed mb-8 flex-1">${project.description || 'A deep dive into architectural patterns and system development.'}</p>
                                        ${project.url ? `<a href="${project.url}" target="_blank" class="text-blue-600 font-bold text-sm inline-flex items-center gap-2 group-hover:translate-x-1 transition-transform no-underline">Read Narrative <i class="fas fa-arrow-right text-xs"></i></a>` : ''}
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
            <section id="experience" class="py-24 md:py-32 bg-slate-900 text-white px-6">
                <div class="max-w-4xl mx-auto">
                    <div class="text-center mb-24">
                        <h2 class="text-4xl md:text-5xl font-bold mb-8">Professional Journey</h2>
                        <div class="w-24 h-1 bg-blue-500 mx-auto rounded-full"></div>
                    </div>
                    
                    <div class="space-y-16">
                        ${experience.map((exp: any, i: number) => `
                            <div class="flex flex-col md:flex-row gap-6 md:gap-16 items-start">
                                <div class="md:w-32 shrink-0 pt-2 font-display text-blue-400 font-bold text-lg">${formatYear(exp.startDate)} — ${exp.endDate ? formatYear(exp.endDate) : 'Present'}</div>
                                <div class="border-l border-slate-700 pl-8 md:pl-16 relative">
                                    <div class="absolute -left-[5px] top-4 w-[10px] h-[10px] rounded-full bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.8)]"></div>
                                    <h3 class="text-2xl font-bold mb-2 capitalize">${exp.role}</h3>
                                    <p class="text-blue-200 font-semibold mb-6 uppercase tracking-widest text-xs">${exp.company}</p>
                                    <p class="text-slate-400 text-sm md:text-base leading-relaxed">${exp.description || ''}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Education -->
            ${education && education.length > 0 && education[0].degree ? `
            <section id="education" class="py-24 md:py-32 px-6 bg-slate-50">
                <div class="max-w-6xl mx-auto">
                    <div class="flex items-center gap-4 mb-20 text-slate-900 text-left">
                        <h2 class="text-3xl font-bold shrink-0">Academic Formation</h2>
                        <div class="h-px bg-slate-200 flex-1"></div>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                        ${education.map((edu: any) => `
                            <div class="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                                <div class="text-blue-600 font-bold text-xs mb-2">${formatYear(edu.startDate)} — ${formatYear(edu.endDate) || 'Present'}</div>
                                <h3 class="text-xl font-bold text-slate-900 mb-2">${edu.degree}</h3>
                                <p class="text-slate-500 font-medium mb-4">${edu.institution}</p>
                                <p class="text-sm text-slate-400 leading-relaxed">${edu.description || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Social Proof (Testimonials) -->
            ${testimonials && testimonials.length > 0 ? `
            <section class="py-24 md:py-32 px-6">
                <div class="max-w-6xl mx-auto">
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-16">
                        <div>
                            <h2 class="text-4xl font-bold text-slate-900 mb-8">Verified Impact</h2>
                            <p class="text-slate-500 leading-relaxed">Direct transmission from partners and stakeholders on the value delivered through our collaborative systems.</p>
                        </div>
                        <div class="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                            ${testimonials.filter(t => t.text).map((t: any) => `
                                <div class="bg-white p-8 md:p-10 rounded-3xl border border-slate-200 shadow-sm italic text-slate-600 leading-relaxed">
                                    <p class="mb-8 text-sm md:text-base">"${t.text}"</p>
                                    <div class="flex items-center gap-4 not-italic">
                                        <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                                            ${t.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div class="font-bold text-slate-900 text-sm truncate max-w-[150px]">${t.name}</div>
                                            <div class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider truncate max-w-[150px]">${t.role} @ ${t.company || 'Partner'}</div>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Contact Section -->
            <section id="contact" class="py-32 md:py-40 px-6 relative overflow-hidden bg-white">
                <div class="absolute -top-40 -right-40 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
                <div class="max-w-4xl mx-auto text-center relative z-10 text-slate-900">
                    <h2 class="text-4xl md:text-7xl font-extrabold mb-10 leading-tight">Ready to start the next <span class="text-blue-600 underline">chapter?</span></h2>
                    <p class="text-lg md:text-xl text-slate-500 mb-16 max-w-2xl mx-auto">Open for innovative roles, consulting contracts, and collaborative systems development.</p>
                    <div class="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-8">
                        <a href="mailto:${contactLinks.email || ''}" class="w-full md:w-auto px-10 py-5 bg-slate-100/50 hover:bg-slate-900 text-slate-900 hover:text-white font-bold rounded-2xl transition-all shadow-xl flex items-center justify-center gap-3 no-underline border border-slate-200">
                            <i class="fas fa-envelope"></i> ${contactLinks.email || 'hello@csedge.co'}
                        </a>
                        ${contactLinks.phone ? `
                            <div class="px-10 py-5 bg-white border border-slate-100 text-slate-900 font-bold rounded-2xl shadow-sm">
                                <i class="fas fa-phone mr-2 text-blue-600"></i> ${contactLinks.phone}
                            </div>
                        ` : ''}
                    </div>
                </div>
            </section>
        </main>

        <footer class="py-12 border-t border-slate-200 px-6 bg-white text-slate-900">
            <div class="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-slate-900 text-center md:text-left">
                <p class="text-sm text-slate-400 font-medium">&copy; ${new Date().getFullYear()} ${safeName}.</p>
                <div class="flex gap-6">
                    ${Object.entries(socialLinks || {}).map(([platform, url]) => url ? `
                        <a href="${url}" target="_blank" class="text-slate-400 hover:text-blue-600 transition-all font-bold text-xs uppercase tracking-widest no-underline">${platform}</a>
                    ` : '').join('')}
                </div>
            </div>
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
                     mobileMenu.classList.remove('translate-x-full', 'opacity-0');
                     lines[0].style.transform = 'rotate(-45deg)';
                     lines[1].style.transform = 'rotate(45deg)';
                     lines[1].style.width = '100%';
                 } else {
                     mobileMenu.classList.add('translate-x-full', 'opacity-0');
                     lines[0].style.transform = 'rotate(0)';
                     lines[1].style.transform = 'rotate(0)';
                     lines[1].style.width = '66%';
                 }
             });
 
             mobileLinks.forEach(link => {
                 link.addEventListener('click', () => {
                     isMenuOpen = false;
                     mobileMenu.classList.add('translate-x-full', 'opacity-0');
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
