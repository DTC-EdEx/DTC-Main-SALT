# Claude instructions — DTC-Main-SALT (core SALT)

This repository is the **SALT framework**: the shared CSS and JavaScript that
the Davis Tech Canvas theme loads on **every Canvas page at the college**, in
browsers and the Canvas mobile app. A change merged into `main` reaches every
course within about 10 minutes, so work carefully and keep changes small.

Program pages and their profiles live in a separate
repository, `DTC-EdEx/dtc-programs`. Its `CLAUDE.md` describes the team, the
programs, and who designs each one. **Since December 8, 2026, designers may
write CSS and JavaScript for their own programs' sub-accounts** (in
`dtc-programs`). Since December 9, 2026, each designer checks their own
pages and code for accessibility and phones, and another designer approves
every program code change; Jodie Ward is the accessibility expert they ask.
Everyone has a free-range Development sub-account. **This repository is still changed
only by Trae and Wes.** Program code that other programs could use may be
proposed for SALT ("Program code proposed for SALT" below).

## Who approves

- **Only Trae Durtschi and Wes change this repository.** Designers send Trae
  requests in Microsoft Teams instead of opening pull requests (see
  "Requests from designers" below). If a designer asks you to change SALT,
  don't open a pull request: help them write the request.
- **Every change needs approval from Trae Durtschi or Wes** before it merges.
  GitHub enforces this through `.github/CODEOWNERS` and the `main` branch
  ruleset.
- **Trae and Wes can each merge their own pull requests alone**, so work
  doesn't stop when one of them is out. GitHub never lets anyone approve their
  own pull request, so the ruleset lists them (repository admins) in its bypass
  list, "for pull requests only." They check "Merge without waiting for
  requirements to be met" on the merge button. Everyone else waits for one of
  them to approve.
- Pull requests Claude opens show up under the GitHub account of the person
  running the session, so that person can't approve them, only bypass-merge
  them (Trae or Wes) or ask the other to approve.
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
- **Accent colors are requested by designers in Microsoft Teams**, with the
  program, the color, and the lead instructor's OK. When Trae or Wes add one,
  add it as `secondary`, run the build, and paste the contrast report into
  the pull request. If it fails contrast, say so plainly and suggest the
  closest darker shade that passes.
- `light`, `pale`, and `gray` can be worked out from the primary color the
  same way the existing programs' colors were. Say so in the pull request.
- Program keys are short (`plumbing`, `hvac`, `electrical`) and become the page
  class `salt-program-<key>`. After adding a program, record its class in that
  program's `CLAUDE.md` in `DTC-EdEx/dtc-programs` (under "Colors").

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
   labels, and never color alone. Jodie Ward is the team's accessibility
   expert. Flag anything uncertain for her in the pull request.
5. **Works in the Canvas mobile app and on a phone screen**, not just a
   computer browser.
6. **`salt.js` loads once per page.** Never add code that assumes it can be
   loaded twice. Sub-accounts must never upload SALT files.
7. Run `node --check` on any JavaScript you change.
8. When a component is added or changed, update
   `examples/salt-component-showcase.html` and the README.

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

Designers send Trae a message in Microsoft Teams. When Trae or Wes bring one
into a session, it should include:

- **A change to SALT's CSS or JavaScript:** a link to the Canvas page they're
  trying to change, a description of what should change, and a screenshot.
- **An accent color:** the program, the color, and that the program's lead
  instructor agreed.

Put the Canvas link and description in the pull request ("Request" section
of the template). If something is missing, say what before changing code.

## Program code proposed for SALT

A designer may check **"Propose for SALT"** on a `dtc-programs` pull request
for their program's `program.css` / `program.js`. **Jodie reviews every
proposal for accessibility** before it is adopted, because SALT runs on
every page at the college (program code itself only needs another
designer's approval). Then Trae or Wes decide whether to adopt it. To
adopt it:

1. Copy it into `salt.css` / `salt.js`, renaming `salt-pilot-` to `salt-`.
   Follow every rule above: scoped to `.salt-` classes, loads once,
   keyboard and screen-reader ready, phones and the Canvas app.
2. Add it to the showcase and the README.
3. In the pull request, link the `dtc-programs` pull request and Jodie's
   accessibility review of the proposal, and list the programs that used it. Those programs then remove
   their copy from `program.css` / `program.js`, so it doesn't load twice.
