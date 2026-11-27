import "server-only"

import { readFileSync } from "node:fs"
import path from "node:path"

import { parseTokenSource, type TokenSource } from "./css-tokens"

/** Reads app/globals.css at render (build) time. Server only. */
export function readTokenSource(): TokenSource {
  return parseTokenSource(readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8"))
}
