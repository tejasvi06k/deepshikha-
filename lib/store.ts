import "server-only";
import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Tiny append-only store: one JSON-lines file per kind in ./data (gitignored).
 * Simple, dependency-free and good for local use, a VPS, or the university demo.
 *
 * TODO(storage): Vercel functions have a read-only / ephemeral filesystem, so on
 * Vercel this will fail (the forms then show a friendly "call us" message).
 * Before going live there, swap append()/readAll() for Supabase (Postgres) or
 * Google Sheets. Nothing else in the app needs to change. Set DATA_DIR to use a
 * different folder (e.g. a mounted volume).
 */
export type Kind = "enquiry" | "volunteer" | "feedback" | "subscribe";
export const KINDS: Kind[] = ["enquiry", "volunteer", "feedback", "subscribe"];

const DIR = process.env.DATA_DIR ?? path.join(process.cwd(), "data");
const file = (kind: Kind) => path.join(DIR, `${kind}.jsonl`);

export type StoredRow = { id: string; createdAt: string } & Record<string, unknown>;

export async function append(kind: Kind, record: Record<string, unknown>): Promise<StoredRow> {
  await fs.mkdir(DIR, { recursive: true });
  const row: StoredRow = { id: randomUUID(), createdAt: new Date().toISOString(), ...record };
  await fs.appendFile(file(kind), JSON.stringify(row) + "\n", "utf8");
  return row;
}

/** Newest first. Seed data is intentionally empty: a missing file means no rows. */
export async function readAll(kind: Kind): Promise<StoredRow[]> {
  try {
    const text = await fs.readFile(file(kind), "utf8");
    return text
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as StoredRow)
      .reverse();
  } catch {
    return [];
  }
}
