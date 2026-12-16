// Salt cannot be pulled back out of a finished soup in minutes, so
// this rescue lowers its concentration instead: some salty broth is
// saved for later, unsalted bulk goes in, and acid, fat, and a touch
// of sweetness take the harsh edge off what remains.
// Calm steps, measured amounts, and a taste at the end carry the rescue.
import { mkdirSync, writeFileSync } from "node:fs";

const plan = `1. Ladle out one-third of the broth into a jar; freeze it as salty seasoning stock, so nothing is wasted.
2. Replace with equal hot water. Stir in 200g frozen peas, 1 grated carrot, and 80g small pasta.
3. Simmer 8 minutes until pasta is tender, adding hot water if it thickens too much.
4. Off heat, stir in 1 tablespoon lemon juice or vinegar, 1 tablespoon butter or cream, 1/2 teaspoon sugar.
5. Taste; if still salty, add hot water 100ml at a time, tasting each time. Serve with unsalted bread or rice.
Why it works: removing salty broth and adding unsalted bulk lowers salt concentration, while acid, fat, and sweetness soften its bite.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan);
