# Claude instructions — DTC-Main-SALT (core SALT)

This repository is the **SALT framework**: the shared CSS and JavaScript that
the Davis Tech Canvas theme loads on **every Canvas page at the college**, in
browsers and the Canvas mobile app. A change merged into `main` reaches every
course within about 10 minutes, so work carefully and keep changes small.

Program pages and their profiles live in a separate
repository, `DTC-EdEx/dtc-programs`. Its `CLAUDE.md` describes the team, the
programs, and who designs each one.

**HTML-only phase (Wes's decision, December 11, 2026).** For the next few
months, designers build **HTML only** for their programs: pages made from
the approved components in `examples/salt-component-showcase.html` (plus
Heather's home page and Wes's Student Lounge), pasted into Canvas. No CSS
or JavaScript goes into a program sub-account. Designers have **read**
access here, so their Claude sessions can read the showcase and README;
they never change this repository. Their only code space is their own
free-range Development folder and Development sub-account in
`dtc-programs`. **This repository is changed only by Trae and Wes.**

## Who approves

- **Only Trae Durtschi and Wes change this repository.** Designers send Wes
  or Trae requests in Microsoft Teams instead of opening pull requests (see
  "Requests from designers" below). If a designer asks you to change SALT,
  don't open a pull request: help them write the request.
- **For now, Jodie's approval is not required to merge** (Trae, December 22,
  2026). The instructions and small details here are still changing often,
  and most of those changes don't need an accessibility review. Trae or Wes
  write or approve each change, and either may merge without Jodie.
- **New components still get Jodie's review.** A new component needs: the
  Canvas page link where it was built (a Development sub-account or Beta),
  then **Jodie's approval** (accessibility), then **Trae's or Wes's**. Ask
  her under "Reviewers" and put the Canvas link in the pull request, plus
  anything uncertain for accessibility. For other changes, asking Jodie is
  optional: do it when a change affects how learners use a component
  (keyboard, screen readers, color, focus).
- **The SALT approvals check** (`.github/approvals/check.js`, with
  `.github/approvals/people.json`) still runs on every pull request and
  shows whether Jodie and Trae or Wes have approved. It is **not a required
  check** right now, so a red X there doesn't block merging. `CODEOWNERS`
  still asks Trae, Wes, and Jodie for a review. The check runs on
  `pull_request_target`, which GitHub blocks in public repositories unless
  an Actions policy allows it (Settings → Actions → Policies, set up for
  `.github/workflows/salt-approvals.yml`). If the check shows "startup
  failure," look at that policy first.
- Pull requests Claude opens show up under the GitHub account of the person
  running the session, so that person can't approve them. For a new
  component, request Jodie as a reviewer when opening one.
- Always work on a branch and open a pull request. Never push to `main`.
- In the pull request, say what changed, which components or programs it
  affects, and how it was tested. Fill in `.github/pull_request_template.md`.

## Working in Claude Code sessions

- Use the team repositories under **`DTC-EdEx`**. `DurtschiDTCLSA/DTC-Main-SALT`
  is an old personal copy: don't work in it. Two repositories with the same
  name can't share one session, so if a session started with the personal
  copy, start a new one with `DTC-EdEx/DTC-Main-SALT`.
- To work on SALT and program pages together, start the session with both
  `DTC-Main-SALT` and `dtc-programs`.
- **Push before the session ends.** Each session runs on its own temporary
  computer. Work that is only committed there, or saved as a patch file there,
  can't be reached from any other session. Push the branch and open a pull
  request so the work lives on GitHub.
- Write for designers, not programmers: plain language, short steps, define
  technical words the first time, and an everyday comparison when a concept
  is new. Lead with what changed and what the person needs to do.

## Production by default, Beta only when asked

- **Default:** open the pull request against this repository. Once merged, it
  is live in production Canvas.
- **Only when someone asks to test in Beta first:**
  1. Copy this repository's current `main` into `DTC-EdEx/DTC-Main-SALT-Beta`
     so Beta matches production. Update the "Last synced" line in its
     `BETA.md`.
  2. Add the change there and push. Canvas Beta loads it within about
     10 minutes.
  3. After the person confirms it works, open the same change as a pull request
     here, noting "tested in Beta."
  Full steps: `docs/canvas-beta-testing.md` in `DTC-EdEx/dtc-programs`.

## Program colors

- Each program's colors are in `tools/program-colors.json`. **Never edit the
  PROGRAM COLORS block in `salt.css` by hand.** Change the JSON, then run
  `node tools/build-program-colors.js`, and paste its contrast report into
  the pull request.
- **Primary colors come from Heather Andicochea.** A program's **accent** is
  `secondary` and is optional. Until a designer asks, leave `secondary` out so
  accents use the primary color.
- **Accent colors are requested by designers in Microsoft Teams** (to Wes or
  Trae), with the
  program, the color, and the lead instructor's OK. When Trae or Wes add one,
  add it as `secondary`, run the build, and paste the contrast report into
  the pull request. If it fails contrast, say so plainly and suggest the
  closest darker shade that passes.
- `light`, `pale`, and `gray` can be worked out from the primary color the
  same way the existing programs' colors were. Say so in the pull request.
- Program keys are short (`plumbing`, `hvac`, `electrical`). Each program's
  `codes` list adds more class names for the same colors: the **course code
  first** (Plumbing = `tepl`, so `salt-program-tepl`), then any other names
  (`cybersecurity` shares Information Technology's `teit`; `workplace-success`
  shares Academic Development's `wksk`). **New pages use the course code.** The key
  (`salt-program-plumbing`) keeps older pages working, so never remove a key
  or a code. The build writes every name into `salt.css`, and into
  `SALT_PROGRAM_KEYS` in `salt.js` (banners are named by key). After adding a
  program, record its class in that program's `CLAUDE.md` in
  `DTC-EdEx/dtc-programs` (under "Colors").

## Rules for changing SALT

1. **Don't break existing pages.** Hundreds of Canvas pages already use SALT
   class names and `data-` attributes. Never rename or remove one without a
   plan for the pages that use it. Prefer adding over changing.
2. **Only style SALT.** Every selector is scoped to `.salt-` classes (or the
   documented DesignPlus/Canvas module hooks already here). Never restyle
   Canvas's own menus, buttons, Gradebook, Quizzes, or Modules.
3. **Follow the README's "Authoring rules"**: Canvas removes `<button>`,
   `<input>`, and `<script>` from pages, so components are authored with
   `<div>`/`<span>`, and `salt.js` turns them into accessible controls.
4. **Accessibility is required, not optional:** WCAG 2.2 AA, works with
   keyboard only (Tab, Enter, Space, Esc), visible focus, screen-reader
   labels, and never color alone. Jodie Ward reviews new components. List
   anything uncertain in the pull request for her.
5. **Works in the Canvas mobile app and on a phone screen**, not just a
   computer browser.
6. **`salt.js` loads once per page.** Never add code that assumes it can be
   loaded twice. Sub-accounts must never upload SALT files.
7. Run `node --check` on any JavaScript you change.
8. When a component is added or changed, update
   `examples/salt-component-showcase.html` and the README.
9. **Text never spills out of a component.** A component with a fixed
   height must have its text boxes in the `BOXES` list of "SALT TEXT FIT" in
   `salt.js` (shrink to a 10 pt floor, then scroll, with a review note for
   teachers and designers). Add its word guidance to the README's "Text that
   doesn't fit" table.

## Home page and Student Lounge examples

- **Course home pages: Heather Andicochea's design, kept here.**
  `examples/home-page-plumbing.html` is the pattern every course home page is
  built from, and the `salt-home` styles and scripts give it its look. Heather
  asks for design changes as requests (below); Trae or Wes make them,
  keeping them accessible and working on phones and in the Canvas app. After
  a change merges, the saved pages in each program's `home-page/` folder in
  `dtc-programs` are updated to match.
- **Student Lounges: Wes's design and code, kept in `dtc-programs`.**
  The example pages live in `student-lounges/examples/` there, and the
  Student Lounges sub-account also loads `student-lounges.css` / `.js` from
  there, after SALT. `examples/student-lounge/` here is the original version
  the design started from. Keith builds each program's lounge pages.

## Requests from designers

Designers send Wes or Trae a message in Microsoft Teams. Wes or Trae make the
change if it proves accessible, works on phones, and is useful for other
programs. When Trae or Wes bring one into a session, it should include:

- **A change to SALT's CSS or JavaScript:** a link to the Canvas page they're
  trying to change, a description of what should change, and a screenshot.
- **An accent color:** the program, the color, and that the program's lead
  instructor agreed.

Put the Canvas link and description in the pull request ("Request" section
of the template). If something is missing, say what before changing code.

## New components proposed by designers (team meeting)

**Decided by Wes and Trae, December 16, 2026.** There is no approval buddy
process (it may come back later). If a designer believes a page needs
something new, it probably helps other programs too, so it comes **here**
for everyone, not into one program's code. This should be **rare**: SALT
stays a small, steady library, not a stream of tweaks. Small fixes to an
existing component are ordinary requests (above).

The designer's side (in `dtc-programs`, "Proposing a new SALT component"):
they build it in their Development folder with `salt-pilot-` names, Claude
runs the SALT check, they test it for accessibility and phones, and they
present it at a team meeting. The team suggests changes, and the designer
makes them.

When Trae or Wes bring an approved proposal into a session:

1. Check that the proposal has the **Canvas link** in the designer's
   Development sub-account, **what the learner does with it**, **which
   programs** could use it, **what was tested**, and the **team meeting
   date**. If something is missing, say what before changing code.
2. Read the component from the designer's Development folder in
   `dtc-programs`. Adopt it here: rename `salt-pilot-` to `salt-`, and
   follow every rule above (scoped to `.salt-` classes, loads once, keyboard
   and screen-reader ready, text fit, phones and the Canvas app). Check it
   doesn't clash with any SALT class, `data-` attribute, or script.
3. Add it to the showcase and README, and put the proposal details and the
   team meeting date in the pull request ("Request" section).
4. Offer to test in Beta first, and request Jodie's review (she approves
   every new component).
