#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const cwd = process.env.INIT_CWD
  ? path.resolve(process.env.INIT_CWD)
  : process.env.PWD
    ? path.resolve(process.env.PWD)
    : process.cwd();
const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const templatesDir = path.join(packageRoot, "templates");
const templateRegistryPath = path.join(templatesDir, "registry.json");
const configName = "csedge.devkit.json";
const UI_COMPONENT_NAMES = [
  "Button",
  "Card",
  "Badge",
  "SectionTitle",
  "Container",
  "Input",
  "Textarea",
  "Divider",
  "Stack",
  "StatCard",
  "EmptyState",
  "CyberButton",
  "GlassCard",
  "ResumeCard",
  "TerminalWindow"
];

const ANSI = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  gray: "\x1b[90m",
};

const BANNER = String.raw`
   ██████╗ ███████╗███████╗██████╗  ██████╗ ███████╗
  ██╔════╝ ██╔════╝██╔════╝██╔══██╗██╔════╝ ██╔════╝
  ██║      ███████╗█████╗  ██║  ██║██║  ███╗█████╗
  ██║      ╚════██║██╔══╝  ██║  ██║██║   ██║██╔══╝
  ╚██████╗ ███████║███████╗██████╔╝╚██████╔╝███████╗
   ╚═════╝ ╚══════╝╚══════╝╚═════╝  ╚═════╝ ╚══════╝
`;

function c(text, color) {
  return `${color}${text}${ANSI.reset}`;
}

function parseArgs(argv) {
  const flags = {};
  const positionals = [];

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (!arg.startsWith("--")) {
      positionals.push(arg);
      continue;
    }

    const key = arg.slice(2);
    if (key.startsWith("no-")) {
      flags[key.slice(3)] = false;
      continue;
    }

    const next = argv[index + 1];
    if (next && !next.startsWith("--")) {
      flags[key] = next;
      index += 1;
      continue;
    }

    flags[key] = true;
  }

  return { flags, positionals };
}

function printBanner(flags) {
  if (flags.banner === false || flags["no-banner"]) return;
  console.log(BANNER);
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function writeFile(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content);
}

function defaultConfig() {
  const hasApp = fs.existsSync(path.join(cwd, "app")) || fs.existsSync(path.join(cwd, "src/app"));
  const base = hasApp ? "app" : "src";
  const isTs = fs.existsSync(path.join(cwd, "tsconfig.json"));

  return {
    templatesDir: `${base}/templates/csedge`,
    dataFile: `${base}/data/portfolio.${isTs ? "ts" : "js"}`,
    rendererFile: `${base}/lib/csedge/template-renderer.${isTs ? "ts" : "js"}`,
    templateComponentFile: `${base}/components/csedge/PortfolioTemplate.${isTs ? "tsx" : "jsx"}`,
    uiDir: `${base}/components/ui`,
    styleFile: `${base}/styles/csedge-ui.css`,
    usingTypeScript: isTs,
  };
}

function getConfig() {
  const configPath = path.join(cwd, configName);
  if (!fs.existsSync(configPath)) return defaultConfig();

  try {
    const parsed = JSON.parse(fs.readFileSync(configPath, "utf8"));
    const migrated = { ...parsed };
    if (!migrated.templateComponentFile && migrated.previewFile) {
      migrated.templateComponentFile = migrated.previewFile
        .replace("PortfolioPreview", "PortfolioTemplate");
    }
    return { ...defaultConfig(), ...migrated };
  } catch {
    return defaultConfig();
  }
}

function initConfig(flags) {
  const target = path.join(cwd, configName);
  if (fs.existsSync(target) && !flags.force) {
    console.log(c(`Config exists: ${configName} (use --force)`, ANSI.yellow));
    return;
  }

  writeFile(target, `${JSON.stringify(defaultConfig(), null, 2)}\n`);
  console.log(`${c("✔", ANSI.green)} Initialized ${configName}`);
}

function getTemplateSlugs() {
  return fs
    .readdirSync(templatesDir)
    .filter((name) => name.endsWith(".ts"))
    .map((name) => name.replace(/\.ts$/, ""))
    .sort((a, b) => a.localeCompare(b));
}

function loadTemplateRegistry() {
  const slugs = getTemplateSlugs();
  const fallback = slugs.map((slug) => ({ slug, style: "modern", category: "general", description: `${slug} template` }));

  if (!fs.existsSync(templateRegistryPath)) return fallback;

  try {
    const parsed = JSON.parse(fs.readFileSync(templateRegistryPath, "utf8"));
    const items = Array.isArray(parsed.templates) ? parsed.templates : [];
    const bySlug = new Map(items.map((item) => [item.slug, item]));
    return slugs.map((slug) => bySlug.get(slug) || fallback.find((item) => item.slug === slug));
  } catch {
    return fallback;
  }
}

function listCommand(scope) {
  if (!scope || scope === "templates") {
    console.log(`\n${c("Templates", ANSI.bold)}\n`);
    for (const template of loadTemplateRegistry()) {
      console.log(`- ${template.slug} (${template.style}/${template.category}) — ${template.description}`);
    }
  }

  if (!scope || scope === "ui") {
    console.log(`\n${c("UI", ANSI.bold)}\n`);
    for (const item of UI_COMPONENT_NAMES) {
      console.log(`- ${item}`);
    }
  }

  console.log("");
}

function doctor() {
  const major = Number(process.versions.node.split(".")[0]);
  const npm = spawnSync("npm", ["--version"], { stdio: "pipe", encoding: "utf8" });

  console.log(`\n${c("CSEdge Devkit Doctor", ANSI.bold)}\n`);
  console.log(major >= 20 ? `${c("✔", ANSI.green)} Node ${process.versions.node}` : `${c("✖", ANSI.yellow)} Node >=20 required`);
  console.log(npm.status === 0 ? `${c("✔", ANSI.green)} npm ${npm.stdout.trim()}` : `${c("✖", ANSI.yellow)} npm not found`);

  if (major < 20 || npm.status !== 0) process.exit(1);
}

function exportedFunctionName(templateCode) {
  const match = templateCode.match(/export\s+const\s+([a-zA-Z0-9_]+)\s*=\s*\(/);
  if (!match) throw new Error("Cannot detect exported template function name.");
  return match[1];
}

function relImport(fromRelative, toRelative) {
  const fromDir = path.dirname(path.resolve(cwd, fromRelative));
  const toAbs = path.resolve(cwd, toRelative);
  let rel = path.relative(fromDir, toAbs).replace(/\\/g, "/");
  rel = rel.replace(/\.(tsx|ts|jsx|js)$/i, "");
  if (!rel.startsWith(".")) rel = `./${rel}`;
  return rel;
}

function portfolioDataContent(ts) {
  if (ts) {
    return `export type PortfolioData = {
  name: string;
  role: string;
  about: string;
  image: string | null;
  aboutImage: string | null;
  projects: { title: string; description: string; url?: string; image?: string; tags?: string[] }[];
  socialLinks: { linkedin?: string; twitter?: string; github?: string; website?: string; instagram?: string };
  contactLinks: { email: string; phone?: string };
  theme: { bgColor: string; textColor: string; accentColor?: string };
  skills: { name: string; level?: string; category?: string }[];
  experience: { role: string; company: string; startDate: string; endDate?: string; description?: string }[];
  education: { degree: string; institution: string; startDate: string; endDate?: string }[];
  certifications: { name: string; issuer: string; date: string; url?: string }[];
  languages: { name: string; proficiency: string }[];
  testimonials: { name: string; role: string; company?: string; text: string }[];
  awards: { name: string; issuer: string; date: string; description?: string }[];
};

// AI SAFE ZONE
export const portfolio: PortfolioData = {
  name: "Kalyan P",
  role: "Developer",
  about: "I build production-grade digital products with my team — Durgesh Vaigandla and Sahas MS — focused on speed, usability, and quality.",
  image: "https://placehold.co/720x720/png?text=Profile+Photo",
  aboutImage: "https://placehold.co/1200x800/png?text=About+Image",
  projects: [
    {
      title: "SaaS Analytics Dashboard",
      description: "A real-time analytics platform with role-based access, KPI tracking, and exportable reporting.",
      url: "https://example.com/analytics-dashboard",
      image: "https://placehold.co/1200x700/png?text=Project+1",
      tags: ["Next.js", "TypeScript", "PostgreSQL"]
    },
    {
      title: "AI Content Studio",
      description: "An AI-assisted writing and publishing workflow tool with team collaboration and version history.",
      url: "https://example.com/ai-content-studio",
      image: "https://placehold.co/1200x700/png?text=Project+2",
      tags: ["React", "Node.js", "OpenAI"]
    },
    {
      title: "Commerce Mobile App",
      description: "A cross-platform shopping app with secure checkout, order tracking, and personalized recommendations.",
      url: "https://example.com/commerce-mobile",
      image: "https://placehold.co/1200x700/png?text=Project+3",
      tags: ["React Native", "Firebase", "Stripe"]
    }
  ],
  socialLinks: {
    instagram: "https://www.instagram.com/csedgelearnofficial/",
    linkedin: "https://www.linkedin.com/company/csedge/",
    github: "https://github.com/CSEdgeOfficial",
    website: "https://csedge.co"
  },
  contactLinks: {
    email: "contact@csedge.co",
    phone: "+1 (555) 123-4567"
  },
  theme: { bgColor: "#0A0F1C", textColor: "#FFFFFF", accentColor: "#4f8cff" },
  skills: [
    { name: "TypeScript", level: "Advanced", category: "Frontend" },
    { name: "React / Next.js", level: "Advanced", category: "Frontend" },
    { name: "Node.js", level: "Advanced", category: "Backend" },
    { name: "PostgreSQL", level: "Intermediate", category: "Database" },
    { name: "System Design", level: "Intermediate", category: "Architecture" }
  ],
  experience: [
    {
      role: "Senior Software Engineer",
      company: "Northstar Labs",
      startDate: "2023-01",
      endDate: "Present",
      description: "Led frontend architecture for SaaS products, improving release velocity and product quality."
    },
    {
      role: "Full-Stack Developer",
      company: "Pixel Forge",
      startDate: "2020-06",
      endDate: "2022-12",
      description: "Built scalable APIs and modern web apps for startup and enterprise clients."
    }
  ],
  education: [
    {
      degree: "B.Tech in Computer Science",
      institution: "State University",
      startDate: "2016",
      endDate: "2020"
    }
  ],
  certifications: [
    {
      name: "AWS Certified Developer",
      issuer: "Amazon Web Services",
      date: "2024",
      url: "https://example.com/certificate/aws-developer"
    }
  ],
  languages: [
    { name: "English", proficiency: "Fluent" },
    { name: "Spanish", proficiency: "Professional" }
  ],
  testimonials: [
    {
      name: "Durgesh Vaigandla",
      role: "Founder",
      company: "CSEdge",
      text: "Kalyan ships clean, practical solutions with strong ownership and execution speed."
    },
    {
      name: "Sahas MS",
      role: "Core Team",
      company: "CSEdge",
      text: "Great at turning ideas into real, production-ready experiences."
    }
  ],
  awards: [
    {
      name: "Engineering Excellence Award",
      issuer: "Northstar Labs",
      date: "2024",
      description: "Recognized for delivering platform-wide performance improvements."
    }
  ]
};
`;
  }

  return `// AI SAFE ZONE
export const portfolio = {
  name: "Kalyan P",
  role: "Developer",
  about: "I build production-grade digital products with my team — Durgesh Vaigandla and Sahas MS — focused on speed, usability, and quality.",
  image: "https://placehold.co/720x720/png?text=Profile+Photo",
  aboutImage: "https://placehold.co/1200x800/png?text=About+Image",
  projects: [
    {
      title: "SaaS Analytics Dashboard",
      description: "A real-time analytics platform with role-based access, KPI tracking, and exportable reporting.",
      url: "https://example.com/analytics-dashboard",
      image: "https://placehold.co/1200x700/png?text=Project+1",
      tags: ["Next.js", "TypeScript", "PostgreSQL"]
    },
    {
      title: "AI Content Studio",
      description: "An AI-assisted writing and publishing workflow tool with team collaboration and version history.",
      url: "https://example.com/ai-content-studio",
      image: "https://placehold.co/1200x700/png?text=Project+2",
      tags: ["React", "Node.js", "OpenAI"]
    },
    {
      title: "Commerce Mobile App",
      description: "A cross-platform shopping app with secure checkout, order tracking, and personalized recommendations.",
      url: "https://example.com/commerce-mobile",
      image: "https://placehold.co/1200x700/png?text=Project+3",
      tags: ["React Native", "Firebase", "Stripe"]
    }
  ],
  socialLinks: {
    instagram: "https://www.instagram.com/csedgelearnofficial/",
    linkedin: "https://www.linkedin.com/company/csedge/",
    github: "https://github.com/CSEdgeOfficial",
    website: "https://csedge.co"
  },
  contactLinks: {
    email: "contact@csedge.co",
    phone: "+1 (555) 123-4567"
  },
  theme: { bgColor: "#0A0F1C", textColor: "#FFFFFF", accentColor: "#4f8cff" },
  skills: [
    { name: "TypeScript", level: "Advanced", category: "Frontend" },
    { name: "React / Next.js", level: "Advanced", category: "Frontend" },
    { name: "Node.js", level: "Advanced", category: "Backend" },
    { name: "PostgreSQL", level: "Intermediate", category: "Database" },
    { name: "System Design", level: "Intermediate", category: "Architecture" }
  ],
  experience: [
    {
      role: "Senior Software Engineer",
      company: "Northstar Labs",
      startDate: "2023-01",
      endDate: "Present",
      description: "Led frontend architecture for SaaS products, improving release velocity and product quality."
    },
    {
      role: "Full-Stack Developer",
      company: "Pixel Forge",
      startDate: "2020-06",
      endDate: "2022-12",
      description: "Built scalable APIs and modern web apps for startup and enterprise clients."
    }
  ],
  education: [
    {
      degree: "B.Tech in Computer Science",
      institution: "State University",
      startDate: "2016",
      endDate: "2020"
    }
  ],
  certifications: [
    {
      name: "AWS Certified Developer",
      issuer: "Amazon Web Services",
      date: "2024",
      url: "https://example.com/certificate/aws-developer"
    }
  ],
  languages: [
    { name: "English", proficiency: "Fluent" },
    { name: "Spanish", proficiency: "Professional" }
  ],
  testimonials: [
    {
      name: "Durgesh Vaigandla",
      role: "Founder",
      company: "CSEdge",
      text: "Kalyan ships clean, practical solutions with strong ownership and execution speed."
    },
    {
      name: "Sahas MS",
      role: "Core Team",
      company: "CSEdge",
      text: "Great at turning ideas into real, production-ready experiences."
    }
  ],
  awards: [
    {
      name: "Engineering Excellence Award",
      issuer: "Northstar Labs",
      date: "2024",
      description: "Recognized for delivering platform-wide performance improvements."
    }
  ]
};
`;
}

function addTemplate(slug, flags) {
  if (!slug) {
    console.error(c("Usage: csedge add template <slug>", ANSI.yellow));
    process.exit(1);
  }

  const config = getConfig();
  const available = new Set(getTemplateSlugs());
  if (!available.has(slug)) {
    console.error(c(`Unknown template: ${slug}`, ANSI.yellow));
    process.exit(1);
  }

  const source = path.join(templatesDir, `${slug}.ts`);
  const target = path.join(cwd, config.templatesDir, `${slug}.ts`);
  if (fs.existsSync(target) && !flags.force) {
    console.error(c(`Template exists: ${config.templatesDir}/${slug}.ts (use --force)`, ANSI.yellow));
    process.exit(1);
  }

  const code = fs.readFileSync(source, "utf8");
  const fn = exportedFunctionName(code);
  writeFile(target, code);

  const dataPath = path.join(cwd, config.dataFile);
  if (!fs.existsSync(dataPath) || flags.force) {
    writeFile(dataPath, portfolioDataContent(config.usingTypeScript));
  }

  const rendererImportTemplate = relImport(config.rendererFile, `${config.templatesDir}/${slug}.ts`);
  const rendererImportData = relImport(config.rendererFile, config.dataFile);
  const renderer = `import { ${fn} } from "${rendererImportTemplate}";
${config.usingTypeScript ? `import type { PortfolioData } from "${rendererImportData}";\n` : ""}
export function renderPortfolioHtml(data${config.usingTypeScript ? ": PortfolioData" : ""}) {
  return ${fn}(data.name, data.about, data.image, data.aboutImage, data.projects, data.socialLinks, data.contactLinks, data.theme, data.skills, data.experience, data.education, data.certifications, data.languages, data.testimonials, data.awards);
}
`;
  writeFile(path.join(cwd, config.rendererFile), renderer);

  const templateImportData = relImport(config.templateComponentFile, config.dataFile);
  const templateImportTemplate = relImport(config.templateComponentFile, `${config.templatesDir}/${slug}.ts`);
  const templateComponent = `"use client";

import { useMemo } from "react";
import { portfolio } from "${templateImportData}";
import { ${fn} } from "${templateImportTemplate}";

function extractNativeParts(html${config.usingTypeScript ? ": string" : ""}) {
  const styleBlocks = [...html.matchAll(/<style[^>]*>([\\s\\S]*?)<\\/style>/gi)]
    .map((match) => match[1])
    .join("\\n");

  const remappedStyles = styleBlocks
    .replace(/\\bhtml\\b/g, ".csedge-native-html")
    .replace(/\\bbody\\b/g, ".csedge-native-body");

  const bodyTagMatch = html.match(/<body([^>]*)>/i);
  const bodyAttributes = bodyTagMatch ? bodyTagMatch[1] : "";
  const classMatch = bodyAttributes.match(/class\\s*=\\s*"([^"]*)"/i);
  const styleMatch = bodyAttributes.match(/style\\s*=\\s*"([^"]*)"/i);
  const bodyClassName = classMatch?.[1] || "";
  const bodyInlineStyle = styleMatch?.[1] || "";

  const bodyMatch = html.match(/<body[^>]*>([\\s\\S]*?)<\\/body>/i);
  const bodyContent = bodyMatch ? bodyMatch[1] : html;

  return { styleBlocks: remappedStyles, bodyContent, bodyClassName, bodyInlineStyle };
}

export function PortfolioTemplate(props${config.usingTypeScript ? ": { data?: typeof portfolio }" : ""}) {
  const data = props?.data || portfolio;
  const html = useMemo(() => ${fn}(data.name, data.about, data.image, data.aboutImage, data.projects, data.socialLinks, data.contactLinks, data.theme, data.skills, data.experience, data.education, data.certifications, data.languages, data.testimonials, data.awards), [JSON.stringify(data)]);
  const { styleBlocks, bodyContent, bodyClassName, bodyInlineStyle } = useMemo(() => extractNativeParts(html), [html]);
  return (
    <div className="csedge-native-template csedge-native-html" style={{ width: "100%", minHeight: "100vh" }}>
      {styleBlocks ? <style dangerouslySetInnerHTML={{ __html: styleBlocks }} /> : null}
      <div
        className={("csedge-native-body " + bodyClassName).trim()}
        style={bodyInlineStyle ? undefined : { margin: 0 }}
        dangerouslySetInnerHTML={{
          __html: bodyInlineStyle
            ? "<div style='" + bodyInlineStyle + "'>" + bodyContent + "</div>"
            : bodyContent,
        }}
      />
    </div>
  );
}
`;
  if (!fs.existsSync(path.join(cwd, config.templateComponentFile)) || flags.force) {
    writeFile(path.join(cwd, config.templateComponentFile), templateComponent);
  }

  console.log(`${c("✔", ANSI.green)} Added template ${slug}`);
  console.log(`${c("Template", ANSI.gray)} ${config.templatesDir}/${slug}.ts`);
  console.log(`${c("Data", ANSI.gray)} ${config.dataFile}`);
  console.log(`${c("Renderer", ANSI.gray)} ${config.rendererFile}`);
  console.log(`${c("Template Component", ANSI.gray)} ${config.templateComponentFile}`);
}

function addUi(name, flags) {
  const config = getConfig();
  const ext = config.usingTypeScript ? "tsx" : "jsx";
  const stylePath = path.join(cwd, config.styleFile);

  const components = {
    Button: `import React from "react";\nimport "../../styles/csedge-ui.css";\n\nexport function Button({ children, className = "", ...props }) {\n  return <button className={"cs-btn " + className} {...props}>{children}</button>;\n}\n`,
    Card: `import React from "react";\nimport "../../styles/csedge-ui.css";\n\nexport function Card({ children, className = "" }) {\n  return <div className={"cs-card " + className}>{children}</div>;\n}\n`,
    Badge: `import React from "react";\nimport "../../styles/csedge-ui.css";\n\nexport function Badge({ children, className = "" }) {\n  return <span className={"cs-badge " + className}>{children}</span>;\n}\n`,
    SectionTitle: `import React from "react";\nimport "../../styles/csedge-ui.css";\n\nexport function SectionTitle({ children, className = "" }) {\n  return <h2 className={"cs-section-title " + className}>{children}</h2>;\n}\n`,
    Container: `import React from "react";\nimport "../../styles/csedge-ui.css";\n\nexport function Container({ children, className = "" }) {\n  return <div className={"cs-container " + className}>{children}</div>;\n}\n`,
    Input: `import React from "react";\nimport "../../styles/csedge-ui.css";\n\nexport function Input({ className = "", ...props }) {\n  return <input className={"cs-input " + className} {...props} />;\n}\n`,
    Textarea: `import React from "react";\nimport "../../styles/csedge-ui.css";\n\nexport function Textarea({ className = "", ...props }) {\n  return <textarea className={"cs-textarea " + className} {...props} />;\n}\n`,
    Divider: `import React from "react";\nimport "../../styles/csedge-ui.css";\n\nexport function Divider({ className = "" }) {\n  return <hr className={"cs-divider " + className} />;\n}\n`,
    Stack: `import React from "react";\n\nexport function Stack({ children, gap = 12, className = "", style = {} }) {\n  return <div className={className} style={{ display: "grid", gap, ...style }}>{children}</div>;\n}\n`,
    StatCard: `import React from "react";\nimport "../../styles/csedge-ui.css";\n\nexport function StatCard({ label, value, helper, className = "" }) {\n  return (\n    <div className={"cs-stat-card " + className}>\n      <div className="cs-stat-label">{label}</div>\n      <div className="cs-stat-value">{value}</div>\n      {helper ? <div className="cs-stat-helper">{helper}</div> : null}\n    </div>\n  );\n}\n`,
    EmptyState: `import React from "react";\nimport "../../styles/csedge-ui.css";\n\nexport function EmptyState({ title = "Nothing here yet", message = "Add content to get started.", action = null, className = "" }) {\n  return (\n    <div className={"cs-empty-state " + className}>\n      <h3>{title}</h3>\n      <p>{message}</p>\n      {action ? <div>{action}</div> : null}\n    </div>\n  );\n}\n`,
    CyberButton: `import React from "react";\n\nexport function CyberButton({ children, className = "", style, onMouseEnter, onMouseLeave, ...props }) {\n    return (\n        <button\n            {...props}\n            className={'cs-cyber-button ' + className}\n            style={{\n                background: 'transparent',\n                border: '2px solid #ff0055',\n                color: '#ff0055',\n                padding: '10px 20px',\n                textTransform: 'uppercase',\n                letterSpacing: '2px',\n                fontWeight: 900,\n                clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)',\n                cursor: 'pointer',\n                transition: 'all 0.3s',\n                ...style\n            }}\n            onMouseEnter={(e) => {\n                e.currentTarget.style.background = '#ff0055';\n                e.currentTarget.style.color = '#fff';\n                e.currentTarget.style.boxShadow = '0 0 20px #ff0055';\n                if (onMouseEnter) onMouseEnter(e);\n            }}\n            onMouseLeave={(e) => {\n                e.currentTarget.style.background = 'transparent';\n                e.currentTarget.style.color = '#ff0055';\n                e.currentTarget.style.boxShadow = 'none';\n                if (onMouseLeave) onMouseLeave(e);\n            }}\n        >\n            {children}\n        </button>\n    );\n}\n`,
    GlassCard: `import React from "react";\n\nexport function GlassCard({ children, className = "", style, onMouseEnter, onMouseLeave, ...props }) {\n    return (\n        <div\n            {...props}\n            className={'cs-glass-card ' + className}\n            style={{\n                background: 'rgba(255, 255, 255, 0.03)',\n                backdropFilter: 'blur(12px)',\n                border: '1px solid rgba(255, 255, 255, 0.08)',\n                borderRadius: '24px',\n                padding: '2rem',\n                transition: 'transform 0.3s ease, border-color 0.3s ease',\n                ...style\n            }}\n            onMouseEnter={(e) => {\n                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';\n                e.currentTarget.style.transform = 'translateY(-5px)';\n                if (onMouseEnter) onMouseEnter(e);\n            }}\n            onMouseLeave={(e) => {\n                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';\n                e.currentTarget.style.transform = 'none';\n                if (onMouseLeave) onMouseLeave(e);\n            }}\n        >\n            {children}\n        </div>\n    );\n}\n`,
    ResumeCard: `import React, { useState } from "react";\n\nexport function ResumeCard({ children, className = "", style, onMouseEnter, onMouseLeave, ...props }) {\n    const [isHovered, setIsHovered] = useState(false);\n    return (\n        <div\n            {...props}\n            className={'cs-resume-card ' + className}\n            style={{\n                background: '#fff',\n                border: \`1px solid \${isHovered ? '#2563eb' : '#e5e7eb'}\`,\n                borderRadius: '10px',\n                padding: '1.5rem',\n                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',\n                display: 'flex',\n                flexDirection: 'column',\n                color: '#000',\n                transform: isHovered ? 'translateY(-4px)' : 'none',\n                boxShadow: isHovered ? '0 10px 20px -5px rgba(0,0,0,0.1)' : 'none',\n                ...style\n            }}\n            onMouseEnter={(e) => {\n                setIsHovered(true);\n                if (onMouseEnter) onMouseEnter(e);\n            }}\n            onMouseLeave={(e) => {\n                setIsHovered(false);\n                if (onMouseLeave) onMouseLeave(e);\n            }}\n        >\n            {children}\n        </div>\n    );\n}\n`,
    TerminalWindow: `import React from "react";\n\nexport function TerminalWindow({ children, title = "bash", className = "", style, ...props }) {\n    return (\n        <div\n            {...props}\n            className={'cs-terminal-window ' + className}\n            style={{\n                border: '1px solid rgba(255, 255, 255, 0.1)',\n                borderRadius: '8px',\n                overflow: 'hidden',\n                background: '#0D0D0D',\n                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',\n                fontFamily: '"Fira Code", monospace',\n                color: '#fff',\n                minWidth: '300px',\n                ...style\n            }}\n        >\n            <div style={{\n                background: 'rgba(255, 255, 255, 0.05)',\n                padding: '0.75rem 1rem',\n                display: 'flex',\n                alignItems: 'center',\n                gap: '0.5rem',\n                borderBottom: '1px solid rgba(255, 255, 255, 0.1)'\n            }}>\n                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }}></div>\n                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }}></div>\n                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }}></div>\n                <div style={{ marginLeft: 'auto', marginRight: 'auto', fontSize: '0.8rem', opacity: 0.5 }}>{title}</div>\n                <div style={{ width: '42px' }}></div>\n            </div>\n            <div style={{ padding: '2rem' }}>\n                {children}\n            </div>\n        </div>\n    );\n}\n`, \n    SkillPill: `import React from "react";\n\nexport function SkillPill({ name, level, ...props }) {\n    return (\n        <div {...props} style={{ padding: '0.6rem 1.2rem', borderRadius: '12px', background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', fontWeight: 500, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s', cursor: 'default' }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'hsl(var(--primary))'; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.05)'; }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'hsl(var(--border))'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>\n            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'hsl(var(--primary))' }}></div>\n            <span>{name}</span>\n            {level && <span style={{ opacity: 0.6, fontSize: '0.8em', marginLeft: '0.2em' }}>({level})</span>}\n        </div>\n    );\n}\n`, \n    ProjectCard: `import React from "react";\n\nexport function ProjectCard({ title, description, imageUrl, url, tags = [], ...props }) {\n    return (\n        <article {...props} style={{ background: 'hsl(var(--card))', borderRadius: '20px', overflow: 'hidden', border: '1px solid hsl(var(--border))', transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>\n            <div style={{ overflow: 'hidden' }}>\n                <img src={imageUrl || \\\`https://placehold.co/600x400/222/white?text=\\${encodeURIComponent(title)}\\\`} alt={title} style={{ width: '100%', height: '200px', objectFit: 'cover', background: 'hsl(var(--border))' }} />\n            </div>\n            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>\n                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0 0 0.5rem 0' }}>{title}</h3>\n                <p style={{ fontSize: '0.95rem', opacity: 0.8, marginBottom: '1.5rem', flex: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{description}</p>\n                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>\n                    {tags.map((t, i) => <span key={i} style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '4px', background: 'hsl(var(--secondary))', color: 'hsl(var(--secondary-foreground))' }}>#{t}</span>)}\n                </div>\n                {url && <a href={url} target="_blank" rel="noopener noreferrer" style={{ marginTop: '1.5rem', textAlign: 'center', justifyContent: 'center', fontSize: '0.9rem', padding: '0.6rem 0', display: 'block', background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))', borderRadius: '6px', textDecoration: 'none', fontWeight: 600 }}>View Project</a>}\n            </div>\n        </article>\n    );\n}\n`\n
  };

  const style = `.cs-container{width:min(1100px,100% - 2rem);margin:0 auto}.cs-section-title{font-size:1.25rem;margin-bottom:.75rem}.cs-btn{padding:.6rem 1rem;border-radius:.6rem;border:1px solid #2a3350;background:#111a2e;color:#fff;font-weight:600;cursor:pointer;transition:all .2s}.cs-btn:hover{filter:brightness(1.08)}.cs-card{background:#0f1628;border:1px solid #2a3350;border-radius:.8rem;padding:1rem}.cs-badge{display:inline-block;padding:.2rem .55rem;border-radius:999px;border:1px solid #2a3350;font-size:.8rem}.cs-input,.cs-textarea{width:100%;border:1px solid #2a3350;background:#0d1425;color:#eaf0ff;border-radius:.6rem;padding:.6rem .75rem}.cs-textarea{min-height:120px;resize:vertical}.cs-divider{border:0;border-top:1px solid #2a3350;margin:1rem 0}.cs-stat-card{border:1px solid #2a3350;background:#0f1628;border-radius:.8rem;padding:1rem}.cs-stat-label{font-size:.78rem;opacity:.75;text-transform:uppercase;letter-spacing:.06em}.cs-stat-value{font-size:1.35rem;font-weight:700;margin-top:.2rem}.cs-stat-helper{font-size:.85rem;opacity:.7;margin-top:.4rem}.cs-empty-state{border:1px dashed #2a3350;border-radius:.8rem;padding:1.25rem;text-align:center}.cs-empty-state h3{margin:0 0 .4rem}.cs-empty-state p{margin:0 0 .85rem;opacity:.8}`;
  if (!fs.existsSync(stylePath) || flags.force) {
    writeFile(stylePath, `${style}\n`);
  }

  const shouldAddAll = !name || name.toLowerCase() === "all";
  for (const [componentName, content] of Object.entries(components)) {
    if (!shouldAddAll && componentName.toLowerCase() !== String(name).toLowerCase()) continue;
    const target = path.join(cwd, config.uiDir, `${componentName}.${ext}`);
    if (fs.existsSync(target) && !flags.force) continue;
    writeFile(target, content);
    console.log(`${c("✔", ANSI.green)} Added UI ${componentName}`);
  }

  console.log(`${c("Style", ANSI.gray)} ${config.styleFile}`);
}

function help() {
  console.log(`${c("@csedge-foundry/ui", ANSI.bold)}\n\nUsage:\n  csedge init [--force]\n  csedge list [templates|ui]\n  csedge add template <slug> [--force]\n  csedge add ui <name|all> [--force]\n  csedge doctor\n\nExamples:\n  npx @csedge-foundry/ui init\n  npx @csedge-foundry/ui list templates\n  npx @csedge-foundry/ui add template minimal\n  npx @csedge-foundry/ui add ui all\n`);
}

function run() {
  const { flags, positionals } = parseArgs(process.argv.slice(2));
  printBanner(flags);

  const [command, subcommand, third] = positionals;

  if (!command || command === "help" || command === "-h" || command === "--help") {
    help();
    return;
  }

  if (command === "init") {
    initConfig(flags);
    return;
  }

  if (command === "list") {
    listCommand(subcommand);
    return;
  }

  if (command === "doctor") {
    doctor();
    return;
  }

  if (command === "add" && subcommand === "template") {
    addTemplate(third, flags);
    return;
  }

  if (command === "add" && subcommand === "ui") {
    addUi(third, flags);
    return;
  }

  help();
  process.exit(1);
}

try {
  run();
} catch (error) {
  console.error(error);
  process.exit(1);
}
