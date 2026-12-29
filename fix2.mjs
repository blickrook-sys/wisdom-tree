import fs from "fs";
let s = fs.readFileSync("src/views/BranchesView.tsx", "utf8");
s = s.replace(/\nconst ALL_ENTRIES: Entry\[\] = \[\]THINKERS, \.\.\.SCHOOLS\]\;/g, "");
s = s.replace(/\nconst branchColors: Record<string, string> = \{\n  meaning: /g, "");
s = s.replace(/const branchOrder = \["meaning", "ego", "connection", "mind"\] as const;\nconst branchOrder = \["meaning", "ego", "connection", "mind"\] as const;/g, "const branchOrder = [\"meaning\", \"ego\", \"connection\", \"mind\"] as const;");
fs.writeFileSync("src/views/BranchesView.tsx", s, "utf8");
console.log("Done");
