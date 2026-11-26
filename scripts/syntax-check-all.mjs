import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const jsFiles = [];

function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith(".js") || entry.name.endsWith(".mjs")) jsFiles.push(full);
    }
}

walk(root);
for (const file of jsFiles) {
    execFileSync(process.execPath, ["--check", file]);
}
console.log(`Syntax check passed across ${jsFiles.length} JS/MJS files.`);
