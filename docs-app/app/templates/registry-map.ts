import { abstractAuraTemplate } from "./source-templates/abstract-aura";
import { architectProTemplate } from "./source-templates/architect-pro";
import { bentoTemplate } from "./source-templates/bento";
import { creativeSparkTemplate } from "./source-templates/creative-spark";
import { creativeStudioTemplate } from "./source-templates/creative-studio";
import { executiveTemplate } from "./source-templates/executive";
import { glassmorphismTemplate } from "./source-templates/glassmorphism";
import { holographicGlitchTemplate } from "./source-templates/holographic-glitch";
import { industrialMonoTemplate } from "./source-templates/industrial-mono";
import { midnightLuxuryTemplate } from "./source-templates/midnight-luxury";
import { minimalTemplate } from "./source-templates/minimal";
import { modernTemplate } from "./source-templates/modern";
import { neoBrutalismTemplate } from "./source-templates/neo-brutalism";
import { nordicMinimalTemplate } from "./source-templates/nordic-minimal";
import { resumeTemplate } from "./source-templates/resume";
import { retroCyberpunkTemplate } from "./source-templates/retro-cyberpunk";
import { sketchbookTemplate } from "./source-templates/sketchbook";
import { techNarrativeTemplate } from "./source-templates/tech-narrative";
import { terminalTemplate } from "./source-templates/terminal";
import { vibrantMinimalTemplate } from "./source-templates/vibrant-minimal";
import { resumeClassicTemplate, resumeModernTemplate, resumeCreativeTemplate } from "./source-templates/verticals/resume";

export const templateMap: Record<string, any> = {
    // Portfolio (20)
    "abstract-aura": abstractAuraTemplate,
    "architect-pro": architectProTemplate,
    "bento": bentoTemplate,
    "creative-spark": creativeSparkTemplate,
    "creative-studio": creativeStudioTemplate,
    "executive": executiveTemplate,
    "glassmorphism": glassmorphismTemplate,
    "holographic-glitch": holographicGlitchTemplate,
    "industrial-mono": industrialMonoTemplate,
    "midnight-luxury": midnightLuxuryTemplate,
    "minimal": minimalTemplate,
    "modern": modernTemplate,
    "neo-brutalism": neoBrutalismTemplate,
    "nordic-minimal": nordicMinimalTemplate,
    "resume": resumeTemplate,
    "retro-cyberpunk": retroCyberpunkTemplate,
    "sketchbook": sketchbookTemplate,
    "tech-narrative": techNarrativeTemplate,
    "terminal": terminalTemplate,
    "vibrant-minimal": vibrantMinimalTemplate,
    // Resume
    "resume-classic": resumeClassicTemplate,
    "resume-modern": resumeModernTemplate,
    "resume-creative": resumeCreativeTemplate,
};

// Dummy Data for portfolio templates
export const mockData = {
    name: "Alex Developer",
    about: "Building the next generation of web experiences.",
    image: "https://placehold.co/800x800/1a1a1a/e0e0e0?text=Alex",
    aboutImage: "https://placehold.co/800x800/222/ddd?text=Bio",
    projects: [
        { title: "Project Alpha", description: "A high-performance modern web application.", tags: ["React", "Typescript"] },
        { title: "Startup Boilerplate", description: "Open source tool to launch faster.", tags: ["Node.js", "MongoDB"] },
        { title: "Design System", description: "Global design tokens and UI library.", tags: ["CSS", "Figma"] }
    ],
    socialLinks: { github: "https://github.com/alex", linkedin: "https://linkedin.com/in/alex" },
    contactLinks: { email: "contact@csedge.co" },
    theme: { bgColor: "#000000", textColor: "#fafafa", accentColor: "#3b82f6" },
    skills: [{ name: "JavaScript" }, { name: "React" }, { name: "Next.js" }, { name: "CSS Architecture" }],
    experience: [
        { role: "Senior Frontend Engineer", company: "TechNova", startDate: "2021-01-01", currentlyWorking: true },
        { role: "Web Developer", company: "Creative Agency", startDate: "2018-05-01", endDate: "2020-12-01" }
    ],
    education: [
        { degree: "B.S. Computer Science", institution: "State University", startDate: "2014-09-01", endDate: "2018-05-01" }
    ]
};

export function getTemplateHtml(slug: string): string {
    const renderFn = templateMap[slug];
    if (!renderFn) return "<h1>Template Not Found</h1>";

    // New vertical templates are zero-arg (self-contained)
    const newVerticals = [
        "resume-classic", "resume-modern", "resume-creative"
    ];

    if (newVerticals.includes(slug)) {
        return renderFn();
    }

    // Portfolio templates use mock data
    return renderFn(
        mockData.name,
        mockData.about,
        mockData.image,
        mockData.aboutImage,
        mockData.projects,
        mockData.socialLinks,
        mockData.contactLinks,
        mockData.theme,
        mockData.skills,
        mockData.experience,
        mockData.education,
        [], [], [], []
    );
}
