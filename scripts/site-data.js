/*
 * ============================================================
 *  SITE DATA  —  scripts/site-data.js   (helper, not a command)
 * ============================================================
 *
 *  deploy.sh and scripts/deploy-batch.mjs are unchanged copies from
 *  dfault-boilerplate. There they ask this helper for the site's
 *  address, to refuse a DEPLOY_REMOTE that belongs to another site.
 *
 *  The boilerplate reads it from src/_data/site.json. This project is
 *  Vite + React and has no such file, so it comes from the canonical
 *  link in index.html instead. When the scripts' error messages say
 *  "site.json", they mean that link.
 *
 *  (The scripts load this file with require(). That works on an ES
 *  module like this one from Node 20.19 / 22.12, which Vite needs too.)
 * ============================================================
 */

import { readFileSync } from "node:fs";

export function loadSiteData() {
	const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
	const match = html.match(/<link rel="canonical" href="([^"]+)"/);
	if (!match) throw new Error("scripts/site-data.js: no canonical link found in index.html");
	return { url: match[1] };
}
