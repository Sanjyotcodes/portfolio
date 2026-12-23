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
  classDef hw fill:#e6efe9,stroke:#1f5a44,stroke-width:1.5px,color:#111111
  classDef sw fill:#e9edfb,stroke:#2d4fd6,stroke-width:1.5px,color:#111111
  classDef decide fill:#f8ece2,stroke:#b8361d,stroke-width:1.5px,color:#111111
  classDef out fill:#fbf9f4,stroke:#111111,stroke-width:1.5px,color:#111111
  classDef data fill:#efebe2,stroke:#57534c,stroke-width:1.5px,color:#111111
`;

// Inter Tight (variable), the site's own sans, so diagram text matches the page.
const font = () =>
  `@font-face{font-family:"Inter Tight";font-weight:100 900;src:url(data:font/woff2;base64,${readFileSync(
    path.join(root, "src/fonts", "InterTight-var.woff2")
  ).toString("base64")}) format("woff2")}`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(
  `<!doctype html><html><head><style>${font()}body{font-family:"Inter Tight"}</style></head><body><div id="probe" style="font-weight:400">a<b style="font-weight:600">b</b></div></body></html>`
);
await page.addScriptTag({ path: mermaidJs });
await page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all(["400", "500", "600"].map((w) => document.fonts.load(`${w} 15px "Inter Tight"`)));
  window.mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    theme: "base",
    fontFamily: '"Inter Tight"',
    htmlLabels: true,
    flowchart: { htmlLabels: true, curve: "basis", padding: 14, nodeSpacing: 34, rankSpacing: 46, useMaxWidth: true },
    themeVariables: {
      fontFamily: '"Inter Tight"',
      fontSize: "15px",
      primaryColor: "#fbf9f4",
      primaryBorderColor: "#111111",
      primaryTextColor: "#111111",
      lineColor: "#6b665c",
      textColor: "#111111",
      clusterBkg: "#f4f1ea",
      clusterBorder: "#cfc8b8",
      edgeLabelBackground: "#fbf9f4",
      titleColor: "#57534c",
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
      .replaceAll('"Inter Tight"', "var(--font-sans)")
      .replaceAll("&quot;Inter Tight&quot;", "var(--font-sans)")
      // The figure around it carries the accessible description.
      .replace(/\s(role|aria-roledescription|aria-labelledby|aria-describedby)="[^"]*"/g, "")
      .replace("<svg ", '<svg aria-hidden="true" focusable="false" ');
    writeFileSync(path.join(outDir, `${name}.${variant}.svg`), svg);
    console.log(`  ${name}.${variant}.svg`);
  }
}
await browser.close();
