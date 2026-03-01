import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const templatesDir = path.join(root, "templates");
const registryPath = path.join(templatesDir, "registry.json");
const outDir = path.join(root, "tmp", "template-validate");

function fail(message) {
  console.error(`✖ ${message}`);
  process.exit(1);
}

function ensureRegistryMatchesFiles() {
  const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));
  const slugs = new Set((registry.templates || []).map((item) => item.slug));
  const files = new Set(
    fs.readdirSync(templatesDir)
      .filter((name) => name.endsWith(".ts"))
      .map((name) => name.replace(/\.ts$/, "")),
  );

  const missing = [...slugs].filter((slug) => !files.has(slug));
  const extra = [...files].filter((slug) => !slugs.has(slug));

  if (missing.length || extra.length) {
    fail(`Registry mismatch. Missing files: [${missing.join(", ")}], Extra files: [${extra.join(", ")}]`);
  }

  return registry.templates || [];
}

function compileTemplates() {
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  const cmd = spawnSync(
    "npx",
    ["--yes", "esbuild", "templates/*.ts", "--outdir", outDir, "--platform=node", "--format=esm"],
    { stdio: "pipe", encoding: "utf8" },
  );

  if (cmd.status !== 0) {
    fail(`Template compilation failed.\n${cmd.stderr || cmd.stdout}`);
  }
}

function sampleArgs() {
  return [
    "Template Validator",
    "Portfolio template runtime validation",
    null,
    null,
    [{
      title: "Preview Project",
      description: "Runtime validation sample project",
      url: "https://example.com/project",
      image: "https://placehold.co/1200x700/png?text=Project",
      tags: ["nextjs", "typescript"],
    }],
    {
      github: "https://github.com/csedge-foundry",
      linkedin: "https://linkedin.com/company/csedge-foundry",
      twitter: "https://x.com/csedge",
    },
    { email: "hello@example.com", phone: "+1 555-0199" },
    { bgColor: "#0d1117", textColor: "#e6edf3", accentColor: "#58a6ff" },
    [{ name: "TypeScript", level: "Advanced", category: "Frontend" }],
    [{ role: "Engineer", company: "CSEdge", startDate: "2022-01-01", description: "Building products" }],
    [{ degree: "B.Tech", institution: "State University", startDate: "2018-01-01", endDate: "2022-01-01" }],
    [{ name: "AWS Certified", issuer: "Amazon", date: "2024-06-01" }],
    [{ name: "English", proficiency: "Fluent" }],
    [{ name: "Alex", role: "Manager", company: "CSEdge", text: "Great execution" }],
    [{ name: "Hackathon Winner", issuer: "Global Dev", date: "2023-11-20" }],
  ];
}

async function validateRuntime(templates) {
  const args = sampleArgs();

  for (const { slug } of templates) {
    const compiledPath = path.join(outDir, `${slug}.js`);
    if (!fs.existsSync(compiledPath)) {
      fail(`Compiled output missing for ${slug}`);
    }

    const mod = await import(pathToFileURL(compiledPath).href + `?t=${Date.now()}`);
    const fn = Object.values(mod).find((value) => typeof value === "function");

    if (!fn) {
      fail(`No exported function found in ${slug}.ts`);
    }

    let html = "";
    try {
      html = fn(...args);
    } catch (error) {
      fail(`Runtime failed for ${slug}.ts: ${error instanceof Error ? error.message : String(error)}`);
    }

    if (typeof html !== "string" || !html.includes("<html")) {
      fail(`Invalid output from ${slug}.ts`);
    }
  }
}

async function main() {
  const templates = ensureRegistryMatchesFiles();
  compileTemplates();
  await validateRuntime(templates);
  fs.rmSync(outDir, { recursive: true, force: true });
  console.log(`✔ Validated ${templates.length} templates (registry + compile + runtime)`);
}

main().catch((error) => fail(error instanceof Error ? error.message : String(error)));
