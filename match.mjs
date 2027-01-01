import fs from "node:fs";
const f = "app/Industries.tsx";
let t = fs.readFileSync(f, "utf8");
if (!t.includes("location.hash")) t = t.replace('import { useState } from "react";', 'import { useEffect, useState } from "react";').replace("const [name, who, challenge, plan] = all[i];", `useEffect(() => { const n = all.findIndex((x) => x[0] === decodeURIComponent(location.hash.slice(1))); if (n >= 0) setI(n); }, []);
  const [name, who, challenge, plan] = all[i];`);
fs.writeFileSync(f, t);
console.log("Reference design lag gaya");
