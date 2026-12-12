// Baccarat Rouge 540: Write the Home Recipe — an original inspired-by
// home perfume recipe built from the public note list. Writes entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `Ruby Amber (original inspired-by blend, not the commercial formula) — 10 ml at ~18%.
Buy from a fragrance supplier: saffron accord, jasmine absolute, amberwood accord, synthetic ambergris, ambroxan 10% in DPG, fir balsam, cedarwood, ethyl-maltol 10% solution ("sugar cane"), oakmoss absolute; plus 190-proof perfumer's alcohol, amber glass spray bottle, droppers (20 drops ≈ 1 ml).
Concentrate, add in this order, swirling 30s between: base first — ambroxan 18 drops, amberwood 14, cedar 6, fir balsam 4, oakmoss 2, ethyl maltol 8; heart — synthetic ambergris 10; top last — jasmine 8, saffron 6. Rest sealed 48h.
Dilute: 1.8 ml concentrate + 8.2 ml perfumer's alcohol in the bottle. Macerate dark/cool 3–4 weeks, shake gently every 2–3 days; scent rounds and sweetens.
Wear: patch-test first; 2–3 sprays on pulse points/clothing, don't rub. Store upright, dark, away from heat; use within 12 months. Keep from flames/eyes; skip if irritated. Too sweet? Cut ethyl maltol to 5.`;

const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${chars}`);
}

const outPath = (process.env.MAKEFUN_OUTPUT_DIR ?? "./out") + "/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
console.log(`Wrote ${chars} characters to ${outPath}`);
