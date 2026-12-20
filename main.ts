// One sentence, chef-judged: yolk + chili crisp emulsion, tossed off-heat.
import * as fs from "node:fs";

const LINE = "Whisk one egg yolk with a spoonful of chili crisp, toss the hot noodles through it off-heat, and watch the broth turn silky, fiery, and restaurant-deep in seconds.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
