#!/usr/bin/env node
/*
 * SALT approvals check (run by .github/workflows/salt-approvals.yml).
 *
 *   node .github/approvals/check.js <author-username> <reviews.json>
 *
 * Every change to SALT needs both (decided by Wes and Trae, December 16, 2026):
 *   - Jodie's approval (accessibility), and
 *   - Trae or Wes: they wrote it, or one of them approved it.
 * If Jodie wrote it, Trae's or Wes's approval is enough.
 *
 * Only each reviewer's latest approve / changes-requested / dismissed review
 * counts, so "Request changes" after an approval takes the approval back.
 * This file and people.json always run from main, never from the pull request.
 */
"use strict";

var fs = require("fs");
var path = require("path");

var author = String(process.argv[2] || "").toLowerCase();
var reviewsFile = process.argv[3];
var people = JSON.parse(fs.readFileSync(path.join(__dirname, "people.json"), "utf8"));

function real(u) {
    return !!u && !/GITHUB-USERNAME/i.test(u);
}
var jodie = String(people.accessibility || "").toLowerCase();
var admins = (people.admins || []).filter(real).map(function (u) { return u.toLowerCase(); });

var latest = {};
try {
    JSON.parse(fs.readFileSync(reviewsFile, "utf8")).forEach(function (r) {
        if (!r || !r.user || !r.user.login) return;
        if (["APPROVED", "CHANGES_REQUESTED", "DISMISSED"].indexOf(r.state) === -1) return;
        latest[r.user.login.toLowerCase()] = r.state;
    });
} catch (e) { /* no reviews yet */ }
function approved(u) {
    return latest[u] === "APPROVED";
}

var missing = [];
if (!real(people.accessibility)) {
    missing.push("Jodie's GitHub username isn't in `.github/approvals/people.json` yet. Trae or Wes add it.");
} else if (author !== jodie && !approved(jodie)) {
    missing.push("**Jodie** approves (accessibility). Ask her under \"Reviewers\" on the right.");
}
var adminOk = admins.indexOf(author) !== -1 || admins.some(approved);
if (!adminOk) {
    missing.push("**Trae or Wes** approves (or wrote the change).");
}
Object.keys(latest).forEach(function (u) {
    if (latest[u] === "CHANGES_REQUESTED" && (u === jodie || admins.indexOf(u) !== -1)) {
        missing.push("@" + u + " asked for changes. They approve once the changes are made.");
    }
});

var summary = missing.length
    ? "## SALT approvals: waiting\n\nEvery SALT change loads on every Canvas page, so it needs Jodie's approval plus Trae's or Wes's.\n\n" +
      missing.map(function (m) { return "- " + m; }).join("\n") + "\n\nApprove with **Review changes → Approve**; this check runs again.\n"
    : "## SALT approvals: passed\n\nJodie and Trae or Wes have signed off.\n";
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
process.exit(missing.length ? 1 : 0);
