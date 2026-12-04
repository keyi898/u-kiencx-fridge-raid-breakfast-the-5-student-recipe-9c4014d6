import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Golden Oat & Egg Fridge Pancakes",
  "Serves 1. 10 minutes, one pan.",
  "",
  "Ingredients:",
  "- 40g rolled oats (4 tbsp)",
  "- 2 large eggs",
  "- 60g frozen peas or sweetcorn, defrosted",
  "- 30g grated cheddar",
  "- 30g Greek yogurt (2 tbsp)",
  "- 1 tsp oil or butter",
  "- 1/2 tsp smoked paprika",
  "- 1/4 tsp salt, pepper to taste",
  "",
  "Method:",
  "1. Whisk eggs in a mug with salt, pepper and paprika.",
  "2. Stir in oats, peas and half the cheddar. Rest 2 minutes so oats soften.",
  "3. Heat oil in a non-stick pan over medium heat.",
  "4. Spoon in 3 small pancakes. Fry 3 minutes until golden underneath.",
  "5. Flip, scatter remaining cheddar on top, fry 2 minutes more until set with crisp edges.",
  "6. Serve hot with cold yogurt on top. Add hot sauce if you have it.",
  "",
  "Protein: about 24g per serving (eggs 12g, cheddar 7g, oats 5g, yogurt and peas 6g, rough total).",
  "Crisp, cheesy and smoky, soft in the middle - breakfast worth getting up for."
].join("\n") + "\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
