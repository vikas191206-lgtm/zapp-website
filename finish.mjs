import fs from "node:fs";
fs.cpSync("final", "app", { recursive: true });
fs.rmSync("final", { recursive: true });
console.log("Naya design lag gaya");
