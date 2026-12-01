import fs from "node:fs";
import path from "node:path";

const srcDir = path.resolve(import.meta.dirname, "../src/styles");
const distDir = path.resolve(import.meta.dirname, "../dist");

fs.mkdirSync(distDir, { recursive: true });

// Copy and bundle CSS
const tokensCss = fs.readFileSync(path.join(srcDir, "tokens.css"), "utf8");
const componentsCss = fs.readFileSync(path.join(srcDir, "components.css"), "utf8");

fs.writeFileSync(path.join(distDir, "tokens.css"), tokensCss, "utf8");
fs.writeFileSync(
  path.join(distDir, "styles.css"),
  `${tokensCss}\n\n${componentsCss}`,
  "utf8"
);

// Prepend "use client"; directive to main client bundles for Next.js App Router compatibility
for (const file of ["index.js", "index.cjs"]) {
  const fullPath = path.join(distDir, file);
  if (fs.existsSync(fullPath)) {
    const code = fs.readFileSync(fullPath, "utf8");
    if (!code.startsWith('"use client"')) {
      fs.writeFileSync(fullPath, `"use client";\n${code}`, "utf8");
    }
  }
}

console.log("Prepared dist/ CSS and Next.js 'use client' directives.");
