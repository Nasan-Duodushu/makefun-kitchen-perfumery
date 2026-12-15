// A 30 g inspired-by blend: public notes only, every amount weighable.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "Kitchen Belle — a 30 g inspired-by blend (public notes only, not the original formula).",
  "Weigh: perfumer's alcohol 24.0 g; blackcurrant accord 1.2 g; pear accord 0.9 g;",
  "iris butter 1.1 g; jasmine absolute 0.8 g; orange blossom absolute 0.6 g;",
  "praline accord 0.7 g; vanilla extract 0.4 g; patchouli oil 0.2 g; tonka absolute 0.1 g.",
  "Mix base first (patchouli, tonka, vanilla, praline), then heart (iris, jasmine,",
  "orange blossom), then top (blackcurrant, pear); stir into the alcohol in a glass bottle.",
  "Cap, shake 30 seconds, then macerate 14 days in a dark cupboard, shaking daily; chill 1 hour,",
  "coffee-filter into a spray bottle. Sweet fruit over powdery iris, warm praline dry-down.",
  "Safety: patch-test one spray on your inner elbow and wait 24 hours before wearing it.",
].join("\n");

if (recipe.length > 800) throw new Error(`recipe is ${recipe.length} chars, cap is 800`);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, recipe + "\n", "utf8");
console.log(`recipe: ${recipe.length} chars`);
