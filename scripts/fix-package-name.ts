import { readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

const appDir = process.cwd();
const appName = basename(appDir);
const pkgPath = join(appDir, "package.json");

try {
  const source = readFileSync(pkgPath, "utf8");
  const pkg = JSON.parse(source);

  if (pkg.name === appName) {
    console.log(`✅ package.json name is already "${appName}"`);
  } else {
    pkg.name = appName;
    const indent = source.match(/^[\t ]+(?=\S)/m)?.[0] ?? "  ";
    writeFileSync(pkgPath, `${JSON.stringify(pkg, null, indent)}\n`);
    console.log(`✅ package.json name updated to "${appName}"`);
  }
} catch (err) {
  if (err instanceof Error) {
    console.error("❌ Failed to update package.json:", err.message);
  }
}
