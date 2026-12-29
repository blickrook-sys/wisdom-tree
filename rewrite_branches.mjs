import fs from "fs";
let src = fs.readFileSync("src/views/BranchesView.tsx", "utf8");
// Remove ALL_ENTRIES block
src = src.replace(/\nconst ALL_ENTRIES: Entry\[\] = \[\]THINKERS, \.\.\.SCHOOLS\]\;/g, "");
// Remove branchColors block
src = src.replace(/\nconst branchColors: Record<string, string> = \{\n  meaning: "var\(--accent-sage\)",\n  ego: "var\(--accent-amber\)",\n  connection: "var\(--accent-sage\)",\n  mind: "var\(--text-muted\)"\n\};\n/g, "");
// Remove duplicate branchOrder
src = src.replace(/const branchOrder = \["meaning", "ego", "connection", "mind"\] as const;\nconst branchOrder = \["meaning", "ego", "connection", "mind"\] as const;/g, "const branchOrder = ["meaning", "ego", "connection", "mind"] as const;");
fs.writeFileSync("src/views/BranchesView.tsx", src, "utf8");
console.log("Done");
