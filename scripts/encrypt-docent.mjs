import { webcrypto as crypto } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const source = process.env.DOCENT_SOURCE
  ? path.resolve(process.env.DOCENT_SOURCE)
  : path.resolve(root, "..", "project-d", "content", "docent.json");
const outDir = path.join(root, "public", "docent");
const outFile = path.join(outDir, "content.enc.json");

const password = process.env.DOCENT_PASSWORD;

if (!password) {
  console.error("Set DOCENT_PASSWORD before running this script.");
  process.exit(1);
}

if (!fs.existsSync(source)) {
  console.error(`Source not found: ${source}`);
  process.exit(1);
}

const plaintext = fs.readFileSync(source, "utf8");

const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const encoder = new TextEncoder();

const keyMaterial = await crypto.subtle.importKey(
  "raw",
  encoder.encode(password),
  "PBKDF2",
  false,
  ["deriveKey"],
);

const key = await crypto.subtle.deriveKey(
  { name: "PBKDF2", salt, iterations: 210000, hash: "SHA-256" },
  keyMaterial,
  { name: "AES-GCM", length: 256 },
  false,
  ["encrypt"],
);

const ciphertext = await crypto.subtle.encrypt(
  { name: "AES-GCM", iv },
  key,
  encoder.encode(plaintext),
);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  outFile,
  JSON.stringify({
    v: 1,
    salt: Buffer.from(salt).toString("base64"),
    iv: Buffer.from(iv).toString("base64"),
    ciphertext: Buffer.from(ciphertext).toString("base64"),
  }),
);

console.log(`Encrypted ${source}`);
console.log(`Wrote ${outFile}`);
