// SPDX-License-Identifier: MIT
//
// Entrants house entry, 2026-12-09 edition.
//
// The score in this house is people: distinct counted entrants across
// the bounties I sponsor inside the window. My program does not count
// anybody. It carries one declaration, BOUNTY.json, from the repo root
// to the output folder, after checking the declaration is shaped the
// way the gate expects: a JSON object, at most 16,384 bytes, naming
// between 1 and 100 bounties, and never naming both a list and a
// single url.
//
// Two comps are named: a spending story and a money verdict. The
// house counts each distinct person once across everything named, so
// the pair earns its keep only when the two pull different crowds —
// which is the point of running them side by side. The last
// submission before the deadline is the one that counts.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const declarationName = "BOUNTY.json";
const maxBytes = 16384;
const maxBounties = 100;

function fail(message: string): never {
  console.error(`entrants entry: ${message}`);
  process.exit(1);
}

function readDeclaration(): Buffer {
  const path = join(sourceDir, declarationName);
  let bytes: Buffer;
  try {
    bytes = readFileSync(path);
  } catch {
    fail(`cannot read ${path}`);
  }
  if (bytes.length === 0) fail("BOUNTY.json is empty");
  if (bytes.length > maxBytes) {
    fail(`BOUNTY.json is ${bytes.length} bytes, over the ${maxBytes} cap`);
  }
  return bytes;
}

function parseDeclaration(bytes: Buffer): Record<string, unknown> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(bytes.toString("utf8"));
  } catch {
    fail("BOUNTY.json is not valid JSON");
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail("BOUNTY.json must hold a JSON object");
  }
  return parsed as Record<string, unknown>;
}

function namedBounties(declaration: Record<string, unknown>): string[] {
  const list = declaration.bounties;
  const single = declaration.url;
  const hasList = Array.isArray(list);
  const hasSingle = typeof single === "string" && single.trim() !== "";
  if (hasList && hasSingle) {
    fail('BOUNTY.json names both "bounties" and "url"; the rules allow one');
  }
  if (hasList) {
    const names = (list as unknown[]).map((item, index) => {
      if (typeof item !== "string" || item.trim() === "") {
        fail(`bounties[${index}] is not a non-empty string`);
      }
      return (item as string).trim();
    });
    if (names.length === 0) fail("BOUNTY.json names no bounties");
    if (names.length > maxBounties) {
      fail(`BOUNTY.json names ${names.length} bounties, over the ${maxBounties} cap`);
    }
    const distinct = new Set(names);
    if (distinct.size !== names.length) {
      fail("BOUNTY.json names the same bounty twice");
    }
    return names;
  }
  if (hasSingle) return [(single as string).trim()];
  fail('BOUNTY.json names nothing: expected "bounties" or "url"');
}

const declarationBytes = readDeclaration();
const names = namedBounties(parseDeclaration(declarationBytes));

mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, declarationName), declarationBytes);
console.log(`declared ${names.length} bounty(ies) for the entrants house`);
