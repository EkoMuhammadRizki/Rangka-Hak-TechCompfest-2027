// Validasi seluruh file JSON di data/ terhadap skema Zod di lib/schema.ts.
// Jalankan: npm run verify:data  (juga dijalankan GitHub Actions di setiap push/PR).
// lib/schema.ts ditranspilasi dengan TypeScript yang sudah ada di devDependencies,
// jadi tidak perlu memasang esbuild atau tsx.

import { readFileSync, readdirSync, writeFileSync, rmSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const __filename = fileURLToPath(import.meta.url);
const root = resolve(dirname(__filename), "..");

async function loadSchemaModule() {
  const src = readFileSync(resolve(root, "lib/schema.ts"), "utf8");
  const { outputText } = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const tmpPath = resolve(root, "scripts/_schema.mjs");
  writeFileSync(tmpPath, outputText, "utf8");
  try {
    return await import(pathToFileURL(tmpPath).href);
  } finally {
    rmSync(tmpPath, { force: true });
  }
}

const {
  kasusDetailSchema,
  suratTemplateConfigSchema,
  samplePersonasFileSchema,
  daruratFileSchema,
  presedenFileSchema,
} = await loadSchemaModule();

let failures = 0;
const readJson = (rel) => JSON.parse(readFileSync(resolve(root, rel), "utf8"));

function check(label, schema, data) {
  const result = schema.safeParse(data);
  if (result.success) {
    console.log("ok  ", label);
    return result.data;
  }
  failures += 1;
  console.error("fail", label);
  console.error(JSON.stringify(result.error.issues, null, 2));
  return null;
}

const suratIds = new Set();
for (const file of readdirSync(resolve(root, "data/surat"))) {
  const data = check(`data/surat/${file}`, suratTemplateConfigSchema, readJson(`data/surat/${file}`));
  if (data) suratIds.add(data.id);
}

for (const file of readdirSync(resolve(root, "data/kasus"))) {
  const rel = `data/kasus/${file}`;
  const data = check(rel, kasusDetailSchema, readJson(rel));
  if (!data) continue;

  if (`${data.id}.json` !== file) {
    failures += 1;
    console.error(`fail ${rel}: id "${data.id}" tidak sama dengan nama file`);
  }
  for (const node of data.nodes) {
    const suratId = node.deliverable?.suratId;
    if (suratId && !suratIds.has(suratId)) {
      failures += 1;
      console.error(`fail ${rel}: node "${node.id}" menunjuk surat "${suratId}" yang tidak ada`);
    }
  }
  if (data._bootstrapByPIC2) {
    console.warn(`warn ${rel}: masih bertanda _bootstrapByPIC2 (konten belum ditinjau PIC kasus)`);
  }
  if (!data.sumberHukum?.length) {
    console.warn(`warn ${rel}: belum punya sumberHukum[]`);
  }
}

check("data/sample-personas.json", samplePersonasFileSchema, readJson("data/sample-personas.json"));
check("data/darurat.json", daruratFileSchema, readJson("data/darurat.json"));

const preseden = check("data/preseden-sipp.json", presedenFileSchema, readJson("data/preseden-sipp.json"));
if (preseden) {
  const perKasus = {};
  for (const p of preseden.preseden) perKasus[p.kasusId] = (perKasus[p.kasusId] ?? 0) + 1;
  for (const id of ["kos-gusur", "phk-sepihak", "order-online", "hutang-teman", "kerja-tak-dibayar"]) {
    const n = perKasus[id] ?? 0;
    const status = n >= preseden.minimalPerKasus ? "dipakai simulator" : "simulator masih ilustrasi";
    console.log(`info preseden ${id}: ${n}/${preseden.minimalPerKasus} (${status})`);
  }
}

if (failures > 0) {
  console.error(`\n${failures} pemeriksaan gagal`);
  process.exit(1);
}
console.log("\nsemua file data valid");
