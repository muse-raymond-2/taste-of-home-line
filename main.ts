const fs = require("node:fs");

const line =
  "Grandma's tomato eggs over rice: fry tomatoes till they slump and catch sweet brown edges, add sugar + bacon fat, eggs off-heat 90s, custardy not rubbery — Sunday, before anyone's awake.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
