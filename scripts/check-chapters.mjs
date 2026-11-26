import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dirs = fs.readdirSync(root).filter((d) => d.startsWith("CH-")).sort();
let missing = 0;

for (const d of dirs) {
    const readme = path.join(root, d, "README.md");
    const html = path.join(root, d, "index.html");
    const rOk = fs.existsSync(readme) && fs.statSync(readme).size > 50;
    const hOk = fs.existsSync(html) && fs.statSync(html).size > 50;
    if (!rOk || !hOk) missing++;
    console.log(`${rOk && hOk ? "[OK]" : "[INCOMPLETE]"} ${d}`);
}
if (missing > 0) process.exit(1);
