import fs from "node:fs";
const env = fs.readFileSync(".env.local", "utf8");
const get = (k) => env.match(new RegExp(k + "=(\\S+)"))[1];
const f = "app/admin/client.ts";
fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace("__URL__", get("SUPABASE_URL")).replace("__KEY__", get("PUBLISHABLE_KEY")));
console.log("Admin panel lag gaya");
