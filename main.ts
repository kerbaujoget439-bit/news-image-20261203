// news-image-20261203: copy the pre-rendered front page to the output dir.
//
// The picture itself is drawn while the entry is built (see the render
// script in the build notes) and shipped here as entry.png; this program
// only copies it, so two runs always write the same bytes. Node 22,
// standard library only, no network.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

const bytes = readFileSync(source);

// Gate-limit warnings: the competition only accepts a whole PNG of at
// most 1 MiB, so refuse loudly instead of writing a losing file.
if (bytes.length < 8 || bytes[0] !== 0x89 || bytes[1] !== 0x50
    || bytes[2] !== 0x4e || bytes[3] !== 0x47) {
  console.error("entry.png is not a PNG file");
  process.exit(1);
}
if (bytes.length > 1048576) {
  console.error(`entry.png is ${bytes.length} bytes, over the 1 MiB gate limit`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Verify the copy byte for byte, so a partial write can never pass.
const again = readFileSync(target);
const digest = (b) => createHash("sha256").update(b).digest("hex");
if (digest(again) !== digest(bytes)) {
  console.error("copy verification failed: output differs from entry.png");
  process.exit(1);
}
console.log(`wrote ${target} (${bytes.length} bytes)`);
