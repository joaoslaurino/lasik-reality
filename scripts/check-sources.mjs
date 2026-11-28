// Report on the behind-the-scenes fact-checking register.
//   npm run sources             → summary + list of everything not yet verified
//   npm run sources -- --strict → same, but exits with an error if anything is unverified (use before launch)
// Requires Node 22.18+ (loads the .ts data files with Node's built-in type stripping).
import { claims } from "../src/data/claims.ts";
import { sources } from "../src/data/sources.ts";

const strict = process.argv.includes("--strict");
const problems = [];

const byStatus = {};
for (const c of claims) byStatus[c.status] = (byStatus[c.status] ?? 0) + 1;

console.log(`\nClaims: ${claims.length}   Sources: ${Object.keys(sources).length}\n`);
for (const status of ["verified", "unverified", "needs-source", "disputed"]) {
  console.log(`  ${status.padEnd(14)} ${byStatus[status] ?? 0}`);
}

// Claims pointing to source ids that don't exist.
for (const c of claims) {
  for (const s of c.sources) {
    if (!sources[s]) problems.push(`Claim "${c.id}" references unknown source "${s}"`);
  }
  if (c.status === "verified" && c.sources.length === 0) {
    problems.push(`Claim "${c.id}" is marked verified but has no sources`);
  }
  if (c.status === "verified" && !c.verifiedOn) {
    problems.push(`Claim "${c.id}" is marked verified but has no verifiedOn date`);
  }
}

// Duplicate claim ids.
const seen = new Set();
for (const c of claims) {
  if (seen.has(c.id)) problems.push(`Duplicate claim id "${c.id}"`);
  seen.add(c.id);
}

// Sources nobody uses (not an error, just tidy-up).
const used = new Set(claims.flatMap((c) => c.sources));
const unused = Object.keys(sources).filter((id) => !used.has(id));

const pending = claims.filter((c) => c.status !== "verified");
if (pending.length) {
  console.log(`\nNot verified yet (${pending.length}):`);
  for (const c of pending) {
    console.log(`  [${c.status}] ${c.id}`);
    console.log(`      ${c.text}`);
    console.log(`      → ${c.where}`);
    if (c.notes) console.log(`      ! ${c.notes}`);
  }
}

if (unused.length) console.log(`\nUnused sources: ${unused.join(", ")}`);

if (problems.length) {
  console.log(`\nProblems:`);
  for (const p of problems) console.log(`  ✗ ${p}`);
}

console.log("");
if (problems.length || (strict && pending.length)) process.exit(1);
