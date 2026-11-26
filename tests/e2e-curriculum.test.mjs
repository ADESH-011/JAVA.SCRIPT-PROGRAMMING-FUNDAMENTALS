import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("all 13 curriculum chapters contain populated README.md and index.html", () => {
    const root = process.cwd();
    const chapters = fs.readdirSync(root).filter((d) => /^CH-\d{2}/.test(d));
    assert.equal(chapters.length, 13);
    for (const ch of chapters) {
        const readme = path.join(root, ch, "README.md");
        const html = path.join(root, ch, "index.html");
        assert.ok(fs.statSync(readme).size > 50, `${ch}/README.md should be populated`);
        assert.ok(fs.statSync(html).size > 50, `${ch}/index.html should be populated`);
    }
});
