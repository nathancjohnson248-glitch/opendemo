import type { Demo } from "./demo-types";

// One recording, two assets: export any demo as a step-by-step help article.

export function exportMarkdown(demo: Demo): string {
  const lines: string[] = [`# ${demo.title}`, ""];
  demo.steps.forEach((step, i) => {
    lines.push(`## Step ${i + 1}: ${step.title}`, "");
    if (step.image) lines.push(`![${step.title}](${step.image})`, "");
    for (const h of step.hotspots) {
      if (h.label) lines.push(`- ${h.label}`);
    }
    if (step.choices?.length) {
      lines.push("", "**Choose your path:**");
      for (const c of step.choices) lines.push(`- ${c.label}`);
    }
    lines.push("");
  });
  return lines.join("\n");
}

export function exportHtml(demo: Demo): string {
  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const steps = demo.steps
    .map((step, i) => {
      const img = step.image
        ? `<img src="${esc(step.image)}" alt="${esc(step.title)}" style="max-width:100%;border-radius:8px;" />`
        : "";
      const tips = step.hotspots
        .filter((h) => h.label)
        .map((h) => `<li>${esc(h.label!)}</li>`)
        .join("");
      return `<section><h2>Step ${i + 1}: ${esc(step.title)}</h2>${img}${tips ? `<ul>${tips}</ul>` : ""}</section>`;
    })
    .join("\n");
  return `<!doctype html>
<html><head><meta charset="utf-8"><title>${esc(demo.title)}</title></head>
<body style="max-width:720px;margin:40px auto;font-family:system-ui;line-height:1.6;padding:0 16px;">
<h1>${esc(demo.title)}</h1>
${steps}
</body></html>`;
}
