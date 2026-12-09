// SPDX-License-Identifier: MIT
//
// House entry for bounty-entrants-daily-20261209-0000.
//
// This program is a courier, nothing more. The entrants house ranks
// sponsors by the people who showed up to their bounties, and it reads
// that count from its own records — my only job here is to tell it
// which bounties are mine. That declaration lives in BOUNTY.json next
// to this file; I read it, sanity-check its shape, and place an
// untouched copy where the grader looks.
//
// Two bounties are named this time. Both were launched inside this
// edition's window, and the house counts each distinct person once
// across everything I name, so the pair is worth more than either
// alone only when they pull different crowds — which is the point of
// running a money verdict next to a spending story.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const declarationFile = "BOUNTY.json";
const byteCap = 16384;
const bountyCap = 100;

function refuse(reason: string): never {
  throw new Error(`declaration refused: ${reason}`);
}

function loadRaw(): Buffer {
  const target = join(botDir, declarationFile);
  let raw: Buffer;
  try {
    raw = readFileSync(target);
  } catch {
    refuse(`no readable file at ${target}`);
  }
  if (raw.length === 0) refuse("the file is empty");
  if (raw.length > byteCap) refuse(`${raw.length} bytes exceeds the ${byteCap} cap`);
  return raw;
}

function extractNames(raw: Buffer): string[] {
  let value: unknown;
  try {
    value = JSON.parse(raw.toString("utf8"));
  } catch {
    refuse("the file does not parse as JSON");
  }
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    refuse("the top level must be a JSON object");
  }
  const record = value as Record<string, unknown>;
  const list = record.bounties;
  const single = record.url;
  if (Array.isArray(list) && typeof single === "string") {
    refuse("both \"bounties\" and \"url\" are present; the rules allow one");
  }
  let names: string[];
  if (Array.isArray(list)) {
    names = list.map((entry, i) => {
      if (typeof entry !== "string" || entry.trim() === "") {
        refuse(`bounties[${i}] is not a non-empty string`);
      }
      return entry as string;
    });
  } else if (typeof single === "string" && single.trim() !== "") {
    names = [single];
  } else {
    refuse("nothing is named: expected a \"bounties\" list or a \"url\"");
  }
  if (names.length === 0) refuse("the bounty list is empty");
  if (names.length > bountyCap) refuse(`${names.length} bounties exceeds the ${bountyCap} cap`);
  const seen = new Set<string>();
  for (const name of names) {
    if (name.length > 2048) refuse("a bounty name runs past 2048 characters");
    if (seen.has(name)) refuse(`the same bounty is named twice: ${name}`);
    seen.add(name);
  }
  return names;
}

function deliver(raw: Buffer): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, declarationFile), raw);
}

const raw = loadRaw();
const names = extractNames(raw);
deliver(raw);
console.log(`house declaration delivered: ${names.length} bounties named`);
for (const name of names) console.log(`  - ${name}`);
