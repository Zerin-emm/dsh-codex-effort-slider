import { createDocument, loadBundle } from "../test/harness.mjs";
import { fileURLToPath } from "node:url";
import { writeFileSync } from "node:fs";
const bundle = fileURLToPath(new URL("../lib/client.js", import.meta.url));
const out = fileURLToPath(new URL("./bundle.css", import.meta.url));
const doc = createDocument();
const b = loadBundle(bundle, doc);
writeFileSync(out, b.plugin.__internals.CSS);
console.log('css bytes', b.plugin.__internals.CSS.length);