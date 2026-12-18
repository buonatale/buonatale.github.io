// Genera salt, IV e payload cifrato per il cancello della pagina.
// Non contiene la password: va passata nell'ambiente, e il JSON in chiaro
// non va committato.
//
// Uso (PowerShell):
//   $env:GATE_PW = "la frase scelta"
//   node tools/prepara.mjs tools\payload.local.json
//   Remove-Item Env:GATE_PW
//
// Incolla salt, iv e data nell'oggetto GATE di index.html.
// Poi cancella il JSON in chiaro.

import { readFileSync } from "node:fs";

const password = process.env.GATE_PW || "";
const payloadPath = process.argv[2];
const iterations = 210000;

if (!password || password.trim().length < 8) {
  console.error("Imposta GATE_PW con una frase di almeno 8 caratteri. Non scriverla nel file.");
  process.exit(1);
}
if (!payloadPath) {
  console.error("Uso: node tools/prepara.mjs <payload.json>");
  process.exit(1);
}

const payload = readFileSync(payloadPath);
JSON.parse(payload.toString("utf8"));

const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const keyMaterial = await crypto.subtle.importKey(
  "raw",
  new TextEncoder().encode(password),
  "PBKDF2",
  false,
  ["deriveKey"]
);
const key = await crypto.subtle.deriveKey(
  {
    name: "PBKDF2",
    salt,
    iterations,
    hash: "SHA-256"
  },
  keyMaterial,
  { name: "AES-GCM", length: 256 },
  false,
  ["encrypt", "decrypt"]
);
const data = new Uint8Array(
  await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, payload)
);
const check = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
if (Buffer.from(check).compare(payload) !== 0) {
  console.error("Verifica fallita: il payload decifrato non coincide.");
  process.exit(1);
}

function b64(bytes) {
  return Buffer.from(bytes).toString("base64");
}

console.log(JSON.stringify({
  iterations,
  salt: b64(salt),
  iv: b64(iv),
  data: b64(data)
}, null, 2));
