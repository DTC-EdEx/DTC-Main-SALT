# Claude instructions — DTC-Main-SALT (core SALT)

This repository is the **SALT framework**: the shared CSS and JavaScript that
the Davis Tech Canvas theme loads on **every Canvas page at the college**, in
browsers and the Canvas mobile app. A change merged into `main` reaches every
course within about 10 minutes, so work carefully and keep changes small.

Program pages and program-only pilot activities live in a separate
repository, `DTC-EdEx/dtc-programs`. Its `CLAUDE.md` describes the team, the
programs, and who designs each one.

## Who approves

- **Every change needs approval from Trae Durtschi or Wes** before it merges.
  GitHub enforces this through `.github/CODEOWNERS` and the `main` branch rules.
- Always work on a branch and open a pull request. Never push to `main`.
- In the pull request, say what changed, which components or programs it
  affects, and how it was tested.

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
  `secondary`. Its designer requests it after talking with the program's lead
  instructor. Until then, leave `secondary` out so accents use the primary color.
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

`examples/home-page-plumbing.html` and `examples/student-lounge/` are the
patterns for every course home page and Student Lounge. **Heather Andicochea**
leads home page design and **Keith Collinwood** leads Student Lounge design.
They can propose changes to these examples and their `salt-home` styles and
scripts. Like any SALT change, Trae or Wes approves. After a design change
merges, the saved pages in each program's `home-page/` or `student-lounge/`
folder in `dtc-programs` are updated to match.

## Promoting a pilot activity from dtc-programs

When a program's pilot activity (`salt-pilot-` classes in
`programs/<program>/program.js` / `program.css`) has passed its mobile and
accessibility review:

1. Copy it here as a SALT component, renaming `salt-pilot-` to `salt-`.
2. Add it to the showcase and README. Open the pull request for Trae or Wes.
   Suggest Beta testing if it's large.
3. After it merges, update the program's pages to the new class names and remove
   the pilot code from `dtc-programs`, in a separate pull request there.
