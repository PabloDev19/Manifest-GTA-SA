import fs from "fs";
import path from "path";
import crypto from "crypto";

const GAME_DIR = "./game";
const OUTPUT = "./manifest.json";

const files = [];

function walk(dir) {
  const entries = fs.readdirSync(dir);

  for (const entry of entries) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);

    if (stat.isDirectory()) {
      walk(full);
    } else {
      const buffer = fs.readFileSync(full);

      const hash = crypto.createHash("sha256").update(buffer).digest("hex");

      files.push({
        path: path.relative(GAME_DIR, full).replace(/\\/g, "/"),
        size: stat.size,
        hash,
      });
    }
  }
}

walk(GAME_DIR);

fs.writeFileSync(
  OUTPUT,
  JSON.stringify(
    {
      version: "1.0.0",
      generatedAt: Date.now(),
      files,
    },
    null,
    2,
  ),
);

console.log("Manifest generado");
