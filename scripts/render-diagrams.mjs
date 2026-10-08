/* Renders every diagrams/*.mmd file with Mermaid into src/diagrams/:
     <name>.wide.svg  – as written (left to right), for laptops
     <name>.tall.svg  – from <name>.tall.mmd if it exists, otherwise the same
                        diagram turned top to bottom, for phones
   The SVGs are committed, so the site never ships Mermaid to visitors.

   Run after editing a diagram:
     npm i --no-save mermaid playwright && npx playwright install chromium
     node scripts/render-diagrams.mjs
*/
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = path.join(root, "diagrams");
const outDir = path.join(root, "src", "diagrams");
const mermaidJs = process.env.MERMAID_JS ?? path.join(root, "node_modules/mermaid/dist/mermaid.min.js");
const playwrightEntry = process.env.PLAYWRIGHT ?? "playwright";
const { chromium } = await import(
  playwrightEntry.startsWith("/") ? pathToFileURL(playwrightEntry).href : playwrightEntry
);

// Shared styles, appended to every diagram: hardware green, software blue,
// decisions in copper, results and data in neutral tones.
const CLASSES = `
  classDef hw fill:#e8f2ee,stroke:#0e5c46,stroke-width:1.5px,color:#15202c
  classDef sw fill:#eaf0fa,stroke:#2453a6,stroke-width:1.5px,color:#15202c
  classDef decide fill:#fbf4e4,stroke:#9a7433,stroke-width:1.5px,color:#15202c
  classDef out fill:#ffffff,stroke:#3b4757,stroke-width:1.5px,color:#15202c
  classDef data fill:#f3f5f8,stroke:#546173,stroke-width:1.5px,color:#15202c
`;

const font = (file, weight) =>
  `@font-face{font-family:"IBM Plex Sans";font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync(
    path.join(root, "src/fonts", file)
  ).toString("base64")}) format("woff2")}`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(
  `<!doctype html><html><head><style>${font("PlexSans-400.woff2", 400)}${font("PlexSans-500.woff2", 500)}${font(
    "PlexSans-600.woff2",
    600
  )}body{font-family:"IBM Plex Sans"}</style></head><body><div id="probe" style="font-weight:400">a<b style="font-weight:600">b</b></div></body></html>`
);
await page.addScriptTag({ path: mermaidJs });
await page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all(["400", "500", "600"].map((w) => document.fonts.load(`${w} 15px "IBM Plex Sans"`)));
  window.mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    theme: "base",
    fontFamily: '"IBM Plex Sans"',
    htmlLabels: true,
    flowchart: { htmlLabels: true, curve: "basis", padding: 14, nodeSpacing: 34, rankSpacing: 46, useMaxWidth: true },
    themeVariables: {
      fontFamily: '"IBM Plex Sans"',
      fontSize: "15px",
      primaryColor: "#ffffff",
      primaryBorderColor: "#3b4757",
      primaryTextColor: "#15202c",
      lineColor: "#6b7787",
      textColor: "#15202c",
      clusterBkg: "#f6f8fa",
      clusterBorder: "#c3ccd6",
      edgeLabelBackground: "#ffffff",
      titleColor: "#546173",
    },
  });
});

mkdirSync(outDir, { recursive: true });
// Turn only the top-level direction; subgraphs keep their own.
const flip = (code) =>
  code.replace(/^(\s*(?:flowchart|graph)\s+)(LR|RL|TB|TD|BT)\b/m, (_, head, dir) =>
    head + (dir === "LR" || dir === "RL" ? "TB" : "LR")
  );

const files = readdirSync(srcDir);
for (const file of files.filter((f) => f.endsWith(".mmd") && !f.endsWith(".tall.mmd"))) {
  const name = file.replace(/\.mmd$/, "");
  const code = readFileSync(path.join(srcDir, file), "utf8") + CLASSES;
  const tallFile = `${name}.tall.mmd`;
  const tall = files.includes(tallFile) ? readFileSync(path.join(srcDir, tallFile), "utf8") + CLASSES : flip(code);
  for (const [variant, text] of [
    ["wide", code],
    ["tall", tall],
  ]) {
    const id = `dg-${name}-${variant}`;
    let svg = await page.evaluate(async ([id, text]) => (await window.mermaid.render(id, text)).svg, [id, text]);
    svg = svg
      // Use the site's own font variable, so text matches the page exactly.
      .replaceAll('"IBM Plex Sans"', "var(--font-sans)")
      .replaceAll("&quot;IBM Plex Sans&quot;", "var(--font-sans)")
      // The figure around it carries the accessible description.
      .replace(/\s(role|aria-roledescription|aria-labelledby|aria-describedby)="[^"]*"/g, "")
      .replace("<svg ", '<svg aria-hidden="true" focusable="false" ');
    writeFileSync(path.join(outDir, `${name}.${variant}.svg`), svg);
    console.log(`  ${name}.${variant}.svg`);
  }
}
await browser.close();
