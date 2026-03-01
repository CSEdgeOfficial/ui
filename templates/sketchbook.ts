export const sketchbookTemplate = (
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
    const safeName = name || 'Artistic Soul';
    const paperColor = "#f5f2eb";
    const inkColor = "#2c2c2c";
    const highlightColor = "#FFD700"; // Highlighter yellow
    const pencilColor = "#707070";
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
      Template: The Sketchbook
    -->
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${safeName} | The Sketchbook</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        <!-- Hand-drawn fonts -->
        <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&family=Patrick+Hand&family=Amatic+SC:wght@400;700&display=swap" rel="stylesheet">
        <style>
            :root {
                --paper: ${paperColor};
                --ink: ${inkColor};
                --highlight: ${highlightColor};
                --pencil: ${pencilColor};
            }
            body {
                font-family: 'Patrick Hand', cursive;
                background-color: var(--paper);
                color: var(--ink);
                margin: 0;
                overflow-x: hidden;
                /* Subtle paper texture pattern */
                background-image: radial-gradient(#d0d0d0 1px, transparent 1px);
                background-size: 20px 20px;
            }
            h1, h2, h3, .font-display {
                font-family: 'Amatic SC', cursive;
            }
            .font-script {
                font-family: 'Caveat', cursive;
            }

            /* Preloader - Pencil Sketching */
            #preloader {
                position: fixed;
                inset: 0;
                background: var(--paper);
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                transition: transform 0.8s ease-in-out;
            }
            .pencil-loader {
                width: 60px;
                height: 60px;
                position: relative;
                animation: sketch 0.5s infinite linear alternate;
            }
            .pencil-loader::before {
                content: '✎';
                font-size: 60px;
                position: absolute;
                top: 0;
                left: 0;
                color: var(--ink);
            }
            @keyframes sketch {
                0% { transform: rotate(-10deg) translateX(-5px); }
                100% { transform: rotate(10deg) translateX(5px); }
            }

            /* Main Layout */
            .notebook-margin {
                border-left: 2px solid rgba(255, 100, 100, 0.3);
                margin-left: 40px;
                padding-left: 40px;
                min-height: 100vh;
            }
            @media (max-width: 768px) {
                .notebook-margin { margin-left: 20px; padding-left: 20px; }
            }

            /* Interaction Reveal */
            .sketch-reveal {
                opacity: 0;
                transform: translateY(20px) rotate(-1deg);
                transition: all 0.6s ease-out;
            }
            .sketch-reveal.active {
                opacity: 1;
                transform: translateY(0) rotate(0);
            }

            /* Styling Elements */
            .highlighter {
                background: linear-gradient(120deg, rgba(255, 215, 0, 0) 0%, rgba(255, 215, 0, 0.4) 100%);
                background-repeat: no-repeat;
                background-size: 100% 40%;
                background-position: 0 88%;
            }
            
            .polaroid {
                background: white;
                padding: 15px 15px 40px 15px;
                box-shadow: 2px 4px 8px rgba(0,0,0,0.1);
                transform: rotate(-2deg);
                transition: transform 0.3s ease;
            }
            .polaroid:hover {
                transform: rotate(0deg) scale(1.02);
                box-shadow: 4px 8px 12px rgba(0,0,0,0.15);
                z-index: 10;
            }
            
            .sticky-note {
                background: #fff740;
                box-shadow: 2px 2px 2px rgba(0,0,0,0.1);
                padding: 20px;
                transform: rotate(2deg);
                position: relative;
            }
            .sticky-note::after {
                content: '';
                position: absolute;
                top: -10px;
                left: 50%;
                width: 30%;
                height: 20px;
                background: rgba(255,255,255,0.4);
                transform: translateX(-50%) rotate(-2deg);
            }

            .rough-border {
                 border: 2px solid var(--ink);
                 border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
            }

            /* Animations */
            .scribble-hover:hover {
                animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
            }
            @keyframes shake {
                10%, 90% { transform: translate3d(-1px, 0, 0); }
                20%, 80% { transform: translate3d(2px, 0, 0); }
                30%, 50%, 70% { transform: translate3d(-2px, 0, 0); }
                40%, 60% { transform: translate3d(2px, 0, 0); }
            }

            /* Mobile Menu */
            #mobile-menu {
                transition: transform 0.3s ease;
                transform: translateX(100%);
                background-image: radial-gradient(#d0d0d0 1px, transparent 1px);
                background-size: 20px 20px;
                background-color: var(--paper);
            }
            #mobile-menu.open {
                transform: translateX(0);
            }
        </style>
    </head>
    <body class="selection:bg-yellow-200 selection:text-black">
        <div id="preloader">
            <div class="pencil-loader"></div>
            <div class="font-script text-2xl mt-4">Sketching...</div>
        </div>

        <nav class="fixed top-0 w-full z-50 bg-[#f5f2eb]/90 backdrop-blur-sm border-b-2 border-dashed border-gray-300">
            <div class="max-w-5xl mx-auto px-6 h-20 flex justify-between items-center">
                <div class="font-display text-4xl font-bold flex items-center gap-2">
                    <span class="text-3xl">✎</span> ${safeName.split(' ')[0]}
                </div>

                <div class="hidden md:flex gap-8 items-center font-script text-xl font-bold">
                    <a href="#about" class="hover:text-yellow-600 transition-colors no-underline">About Me</a>
                    <a href="#works" class="hover:text-yellow-600 transition-colors no-underline">My Work</a>
                    <a href="#journey" class="hover:text-yellow-600 transition-colors no-underline">Journey</a>
                    <a href="#contact" class="px-6 py-2 rough-border bg-white hover:bg-yellow-100 transition-colors no-underline">Say Hi!</a>
                </div>

                <button id="menu-btn" class="md:hidden text-2xl">
                    <i class="fas fa-bars"></i>
                </button>
            </div>
        </nav>

        <!-- Mobile Menu -->
        <div id="mobile-menu" class="fixed inset-0 z-40 flex flex-col justify-center items-center gap-8 md:hidden">
            <a href="#about" class="font-display text-5xl hover:underline decoration-wavy decoration-yellow-500 mobile-link">About Me</a>
            <a href="#works" class="font-display text-5xl hover:underline decoration-wavy decoration-yellow-500 mobile-link">My Work</a>
            <a href="#journey" class="font-display text-5xl hover:underline decoration-wavy decoration-yellow-500 mobile-link">Journey</a>
            <a href="#contact" class="font-display text-5xl hover:underline decoration-wavy decoration-yellow-500 mobile-link">Say Hi!</a>
        </div>

        <div class="max-w-5xl mx-auto pt-24 px-4">
            <div class="notebook-margin">
                
                <!-- Hero -->
                <section id="about" class="min-h-[80vh] flex flex-col justify-center py-20 relative">
                    <div class="flex flex-col-reverse md:flex-row items-center gap-12">
                        <div class="flex-1 text-center md:text-left">
                            <div class="inline-block transform -rotate-3 mb-6">
                                <span class="bg-yellow-200 px-4 py-1 font-script text-2xl font-bold shadow-sm">Hello there! 👋</span>
                            </div>
                            <h1 class="text-7xl md:text-9xl font-display font-bold leading-[0.85] mb-8">
                                I'm <span class="highlighter">${safeName.split(' ')[0]}</span>.
                            </h1>
                            <p class="font-script text-3xl md:text-4xl text-gray-600 leading-relaxed mb-10">
                                ${about || 'Just a creative soul doodling my way through code and design.'}
                            </p>
                            <div class="flex flex-wrap gap-4 justify-center md:justify-start">
                                ${Object.entries(socialLinks || {}).length > 0 ? Object.entries(socialLinks).map(([platform, url]) => url ? `
                                    <a href="${url}" target="_blank" class="w-12 h-12 rounded-full border-2 border-black flex items-center justify-center text-xl hover:bg-black hover:text-white transition-all transform hover:-rotate-12 no-underline">
                                        <i class="${getSocialIconClass(platform)}"></i>
                                    </a>
                                ` : '').join('') : ''}
                            </div>
                        </div>
                        <div class="relative w-64 md:w-80">
                            ${image ? `
                            <div class="polaroid">
                                <div class="aspect-square bg-gray-100 overflow-hidden mb-4 grayscale hover:grayscale-0 transition-all">
                                    <img src="${image}" class="w-full h-full object-cover">
                                </div>
                                <div class="font-script text-center text-xl text-gray-500">Me, lately</div>
                            </div>
                            <!-- Tape effect -->
                            <div class="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-white/40 border-l border-r border-white/60 shadow-sm transform -rotate-2"></div>
                            ` : `<div class="w-full aspect-square rough-border flex items-center justify-center bg-white"><span class="font-script text-2xl text-gray-400">Insert Photo Here</span></div>`}
                        </div>
                    </div>
                </section>

                <!-- Work -->
                ${projects && projects.length > 0 && projects[0].title ? `
                <section id="works" class="py-24">
                    <div class="flex items-center gap-4 mb-16">
                        <h2 class="text-6xl font-display font-bold">My Doodles & Projects</h2>
                        <div class="h-1 bg-black flex-1 border-b-2 border-dashed border-gray-400"></div>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-16">
                        ${projects.map((project: any, i: number) => `
                            <div class="sketch-reveal group">
                                <div class="relative bg-white border-2 border-black p-2 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-2 transition-all duration-300">
                                    ${project.image ? `
                                    <div class="aspect-video border-b-2 border-black overflow-hidden bg-gray-100">
                                        <img src="${project.image}" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all">
                                    </div>
                                    ` : ''}
                                    <div class="p-6">
                                        <div class="flex flex-wrap gap-2 mb-4">
                                            ${(project.tags || []).map((t: string) => `<span class="font-script text-lg px-2 bg-yellow-100 border border-black rounded-lg transform rotate-1">${t}</span>`).join('')}
                                        </div>
                                        <h3 class="text-4xl font-display font-bold mb-3 group-hover:underline decoration-wavy decoration-yellow-400">${project.title}</h3>
                                        <p class="font-script text-2xl text-gray-600 mb-6">${project.description}</p>
                                        ${project.url ? `<a href="${project.url}" target="_blank" class="inline-block font-display text-2xl font-bold border-b-2 border-black hover:text-yellow-600 no-underline">See it live →</a>` : ''}
                                    </div>
                                    <!-- Spirals -->
                                    <div class="absolute -left-3 top-4 w-6 h-6 rounded-full border-2 border-black bg-white"></div>
                                    <div class="absolute -left-3 top-16 w-6 h-6 rounded-full border-2 border-black bg-white"></div>
                                    <div class="absolute -left-3 top-28 w-6 h-6 rounded-full border-2 border-black bg-white"></div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </section>
                ` : ''}

                <!-- Experience Timeline -->
                ${experience && experience.length > 0 && experience[0].role ? `
                <section id="journey" class="py-24">
                     <h2 class="text-6xl font-display font-bold mb-16 text-center">My Journey So Far</h2>
                     <div class="relative border-l-4 border-black ml-4 md:ml-12 space-y-16">
                        ${experience.map((exp: any, i: number) => `
                            <div class="sketch-reveal relative pl-12">
                                <div class="absolute -left-[14px] top-6 w-6 h-6 bg-white border-4 border-black rounded-full"></div>
                                <div class="bg-white p-6 md:p-8 rounded-2xl border-2 border-dashed border-gray-300 transform hover:rotate-1 transition-transform">
                                    <span class="bg-black text-white px-3 py-1 font-display text-xl tracking-wider rounded-sm transform -rotate-2 inline-block mb-3">
                                        ${formatYear(exp.startDate)} - ${exp.endDate ? formatYear(exp.endDate) : 'Now'}
                                    </span>
                                    <h3 class="text-4xl font-display font-bold mb-1">${exp.role}</h3>
                                    <h4 class="font-script text-2xl font-bold text-gray-500 mb-4">@ ${exp.company}</h4>
                                    <p class="font-script text-xl text-gray-700 leading-relaxed">${exp.description || ''}</p>
                                </div>
                            </div>
                        `).join('')}
                     </div>
                </section>
                ` : ''}

                <!-- Skills & Education Mix -->
                <section class="py-24 grid grid-cols-1 lg:grid-cols-2 gap-16">
                     <!-- Skills -->
                     ${skills && skills.length > 0 ? `
                     <div>
                        <h2 class="text-5xl font-display font-bold mb-8">Things I Can Do</h2>
                        <div class="flex flex-wrap gap-4">
                            ${skills.map(s => `
                                <div class="sketch-reveal px-6 py-2 border-2 border-black rounded-[255px_15px_225px_15px/15px_225px_15px_255px] font-script text-2xl hover:bg-yellow-200 transition-colors cursor-default transform hover:-rotate-3">
                                    ${s.name}
                                </div>
                            `).join('')}
                        </div>
                     </div>
                     ` : ''}

                     <!-- Education -->
                     ${education && education.length > 0 ? `
                     <div>
                        <h2 class="text-5xl font-display font-bold mb-8">Classes & Degrees</h2>
                        <div class="space-y-6">
                            ${education.map(edu => `
                                <div class="sketch-reveal sticky-note">
                                    <div class="font-script text-xl font-bold mb-2 text-gray-500">${formatYear(edu.startDate)} - ${formatYear(edu.endDate) || 'Present'}</div>
                                    <h3 class="font-display text-3xl font-bold border-b border-gray-400 pb-1 mb-2 inline-block">${edu.degree}</h3>
                                    <div class="font-script text-2xl">${edu.institution}</div>
                                </div>
                            `).join('')}
                        </div>
                     </div>
                     ` : ''}
                </section>

                <!-- Awards & Certs -->
                ${(awards.length > 0 || certifications.length > 0) ? `
                <section class="py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                    ${awards.length > 0 ? `
                        <div class="bg-white border-2 border-black p-8 relative scribble-hover">
                             <!-- Paper Clip -->
                             <div class="absolute -top-4 right-8 text-4xl text-gray-400">📎</div>
                             <h3 class="font-display text-4xl font-bold mb-6 underline decoration-wavy decoration-red-400">Trophies & Wins</h3>
                             <ul class="space-y-4 font-script text-2xl list-disc pl-6">
                                ${awards.map(a => `
                                    <li><span class="font-bold">${a.name}</span> <span class="text-gray-500 text-lg">from ${a.issuer}</span></li>
                                `).join('')}
                             </ul>
                        </div>
                    ` : ''}

                    ${certifications.length > 0 ? `
                        <div class="bg-white border-2 border-black p-8 relative scribble-hover">
                             <!-- Paper Clip -->
                             <div class="absolute -top-4 right-8 text-4xl text-gray-400">📎</div>
                             <h3 class="font-display text-4xl font-bold mb-6 underline decoration-wavy decoration-blue-400">Certified In</h3>
                             <ul class="space-y-4 font-script text-2xl list-disc pl-6">
                                ${certifications.map(c => `
                                    <li><span class="font-bold">${c.name}</span> <span class="text-gray-500 text-lg">by ${c.issuer}</span></li>
                                `).join('')}
                             </ul>
                        </div>
                    ` : ''}
                </section>
                ` : ''}
                
                <!-- Testimonials -->
                 ${testimonials.length > 0 ? `
                <section class="py-24">
                     <h2 class="text-5xl font-display font-bold mb-12 text-center">What People Say</h2>
                     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        ${testimonials.filter(t => t.text).map((t, i) => `
                            <div class="sketch-reveal relative p-6 bg-white border border-gray-200 shadow-md">
                                <div class="text-6xl text-gray-200 absolute top-2 left-2 font-serif">"</div>
                                <p class="font-script text-2xl relative z-10 mb-6 mt-4"> ${t.text} </p>
                                <div class="flex items-center gap-3 border-t border-gray-100 pt-4">
                                    <div class="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white font-display text-xl">
                                        ${t.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div class="font-display text-xl font-bold">${t.name}</div>
                                        <div class="font-script text-lg text-gray-500">${t.role}</div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                     </div>
                </section>
                ` : ''}

                <!-- Contact -->
                <section id="contact" class="py-32 text-center">
                    <div class="inline-block transform rotate-2">
                        <div class="rough-border px-12 py-12 bg-white hover:bg-yellow-50 transition-colors max-w-2xl mx-auto shadow-xl">
                            <h2 class="text-7xl font-display font-bold mb-6">Let's Write a Story!</h2>
                            <p class="font-script text-3xl text-gray-600 mb-10">Have an idea? Let's sketch it out together.</p>
                            <a href="mailto:${contactLinks.email || ''}" class="inline-block bg-black text-white font-display text-3xl px-8 py-3 transform -rotate-1 hover:rotate-1 hover:scale-105 transition-all no-underline">
                                Email Me: ${contactLinks.email || 'hello@sketch.com'}
                            </a>
                            <div class="mt-8 flex justify-center gap-6 text-gray-400">
                                <i class="fas fa-pencil-alt text-2xl animate-bounce"></i>
                                <i class="fas fa-eraser text-2xl"></i>
                                <i class="fas fa-ruler text-2xl"></i>
                            </div>
                        </div>
                    </div>
                </section>

                <footer class="py-12 border-t-2 border-black text-center font-script text-xl text-gray-500">
                    <p>&copy; ${new Date().getFullYear()} ${safeName}</p>
                </footer>
            </div>
        </div>

        <script>
            // Preloader
            window.addEventListener('load', () => {
                setTimeout(() => {
                    document.getElementById('preloader').style.transform = 'translateY(-100%)';
                    setTimeout(() => {
                        document.querySelectorAll('.sketch-reveal').forEach(el => observer.observe(el));
                    }, 500);
                }, 1500);
            });

            // Scroll Reveal
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            }, { threshold: 0.1 });

            // Mobile Menu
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
