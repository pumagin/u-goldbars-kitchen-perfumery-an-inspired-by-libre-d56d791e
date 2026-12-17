import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One 30.00g bottle; ingredient weights sum to exactly 30.00g.
const entry = `First Flat — an original Libre-inspired perfume (30.00g bottle)
For my sister's first morning in her own flat: bright, clean, brave.
Top: lavender oil 0.60g, mandarin oil 0.45g, blackcurrant absolute 0.15g, petitgrain oil 0.30g.
Heart: lavender absolute 0.30g, orange blossom absolute 0.60g, jasmine absolute 0.30g.
Base: synthetic musk 0.45g, vanilla absolute 0.45g, cedarwood oil 0.30g, ambergris accord (ambroxan) 0.15g.
Carrier: perfumer's alcohol 25.95g.
Mix: on a 0.01g kitchen scale, weigh base, heart, then top into a clean glass; add alcohol, swirl 1 minute, funnel into a dark spray bottle.
Macerate sealed in a cool dark cupboard 14 days, shaking gently daily; rest 2 days, then spray.
Patch test: dab a little inside one elbow, wait 24 hours, and do not use if it reddens or itches.
`;

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
