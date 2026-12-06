// news-image-20261206: copies the entry image to the output directory.
// The image (news.png, JPEG bytes) is the original 6 December 2026
// world-news front page generated for this entry. Stdlib only, no network.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(new URL("./news.png", import.meta.url), dest);
// Fail loudly instead of silently shipping a missing output.
if (!existsSync(dest) || statSync(dest).size === 0) {
  throw new Error("entry.png was not written");
}
