/**
 * Crawl Moodle books via Playwright (uses system chromium).
 * Expects Moodle session cookies exported to _scratch/moodle-cookies.json
 * OR run headed with storageState.
 *
 * Usage: node extract_books.mjs
 * For this project we primarily use the Playwright MCP browser;
 * this script is a fallback offline crawler when cookies are provided.
 */
import fs from "fs";
import path from "path";

const ROOT = "D:/apps";
const listPath = path.join(ROOT, "harness/inventory/text-books.json");
console.log("See Playwright MCP extraction; list at", listPath);
