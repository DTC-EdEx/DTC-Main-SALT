# SALT Learning Framework — Davis Tech

SALT is the set of reusable Canvas page components (cards, tabs, reveals, games, checklists, and more) used by the Educational Excellence team. The code is hosted on GitHub Pages and loaded by the Canvas theme, so a change merged into `main` reaches every Canvas page within about 10 minutes.

## Files

| File | What it holds | Edit it when… |
| --- | --- | --- |
| `salt.css` | All SALT component styles, shared by the browser and the mobile app | You change how a component looks |
| `salt.js` | All SALT component behavior, shared by the browser and the mobile app | You change how a component works |
| `Salt.EdEx.4.0.css` | Browser-only styles: DesignPlus colors, Canvas module colors, page navigation buttons. Loads `salt.css`. | Something should look different only in a web browser |
| `Salt.Mobile.4.0.css` | Mobile-app-only styles. Loads `salt.css`. | Something should look different only in the Canvas app |
| `Salt.EdEx.4.0.js` | Loads DesignPlus, ReadSpeaker, and Davis Tools, then `salt.js` | You change those browser add-ons |
| `Salt.Mobile.4.0.js` | Marks the page as the mobile app, then loads `salt.js` | Rarely |
| `tools/program-colors.json`, `tools/build-program-colors.js` | Each program's seven colors, and the script that turns them into CSS | A program's colors change |
| `examples/salt-component-showcase.html` | The approved component showcase page, ready to paste into the Canvas HTML editor | A component is added or changed |
| `examples/student-lounge/` | The Electrical Student Lounge home page and its pages (Advising and Support, Peer Mentorship, Faculty Contact Info, Course Completion Instructions), ready to paste | The original Student Lounge design. Wes's current design is in `student-lounges/examples/` in `DTC-EdEx/dtc-programs` |
| `examples/home-page-plumbing.html` | A course home page (title bar, banner, quick links, welcome, module explorer), ready to paste into a course's Front Page | You start a new course home page |

The file names keep `4.0` so the Canvas theme never has to change.

## Canvas theme files (Admin → Themes → Upload)

Browser CSS file:

```css
@import url(https://designplus.ciditools.com/css/content.css);
@import url(https://designplus.ciditools.com/css/editor.css);
@import url("https://dtc-edex.github.io/DTC-Main-SALT/Salt.EdEx.4.0.css?v=4.2");
```

Browser JavaScript file:

```js
(function () {
  var s = document.createElement("script");
  s.src = "https://dtc-edex.github.io/DTC-Main-SALT/Salt.EdEx.4.0.js?v=4.2";
  document.head.appendChild(s);
})();
```

Mobile app CSS file:

```css
@import url(https://designplus.ciditools.com/css/mobile.css);
@import url("https://dtc-edex.github.io/DTC-Main-SALT/Salt.Mobile.4.0.css?v=4.2");
```

Mobile app JavaScript file:

```js
(function () {
  var s = document.createElement("script");
  s.src = "https://dtc-edex.github.io/DTC-Main-SALT/Salt.Mobile.4.0.js?v=4.2";
  document.head.appendChild(s);
})();
```

### About `?v=`

You do not need to change the version number. It is only a cache-buster: GitHub tells browsers to keep each file for 10 minutes, so every update reaches Canvas on its own within about 10 minutes. Changing the number (for example `?v=4.2` to `?v=4.3`) only matters if you need a change to show up sooner, and even then it refreshes `Salt.EdEx.4.0.css` and the JavaScript right away but not `salt.css`, which still follows the 10-minute rule. To see a change sooner on your own computer, do a hard refresh (Ctrl+Shift+R, or Cmd+Shift+R on a Mac). The Canvas mobile app can hold on to files longer; closing and reopening the app usually fixes that.

## Program colors

Each program's colors come from Heather Andicochea's **Program Color Palettes** sheet. Every color in `salt.css` comes from these, so changing a program's look means changing a few hex codes in `tools/program-colors.json`.

| Palette sheet | In `program-colors.json` | Used for |
| --- | --- | --- |
| PRIMARY | `primary` | Banner, headings, table headers, buttons, icons, focus outlines |
| (accent) | `secondary` | Section labels, active menu item, flip cards. Leave it out until the program asks for an accent; accents then use the primary color. |
| SOFT | `pale` | Unselected tabs, accordion buttons, tinted panels |
| MEDIUM | `light` and `gray` | Borders and dividers |
| WHITE | `white` | Page, cards and the selected tab |
| CHARCOAL | `text` | Body text |

The sheet's LIGHT GRAY (`#e8e8e8`) isn't needed: SOFT and MEDIUM cover the tab and border roles. Hover shades, darker and paler versions, and muted text are worked out automatically.

**Use a program's colors on a page** by adding its class to the page wrapper:

```html
<div class="salt-page salt-program-plumbing">
```

A page with no program class uses the default colors (currently Plumbing). Answer card feedback (a light green card with a check for correct, a light red card with an X for incorrect) stays the same in every program. Manufacturing Technology's palette is still to be decided.

| Program | Page class | Primary | Accent |
| --- | --- | --- | --- |
| Academic Development | `salt-program-academic-development` | `#163969` | — |
| Automation | `salt-program-automation` | `#980000` | — |
| Automotive Technology | `salt-program-automotive` | `#5d232f` | — |
| Business | `salt-program-business` | `#0c574a` | — |
| CDL | `salt-program-cdl` | `#203b59` | — |
| Composites | `salt-program-composites` | `#45605f` | — |
| Control System and Robotics | `salt-program-robotics` | `#980000` | — |
| Cosmetology | `salt-program-cosmetology` | `#574c78` | — |
| Culinary Arts | `salt-program-culinary` | `#305c30` | — |
| Data Technology | `salt-program-data-technology` | `#172554` | — |
| Dental Assisting | `salt-program-dental` | `#006d8f` | — |
| Diesel Technology | `salt-program-diesel` | `#19413e` | — |
| Drafting and Design | `salt-program-drafting` | `#0072b2` | — |
| Electrical Apprenticeship | `salt-program-electrical` | `#484959` | `#0062b8` |
| EMT | `salt-program-emt` | `#8b0000` | — |
| Firefighter | `salt-program-firefighter` | `#8b0000` | — |
| Home Health Aide | `salt-program-home-health` | `#5b72b3` | — |
| HVACR Technician | `salt-program-hvac` | `#144931` | `#3a3e41` |
| Information Technology | `salt-program-information-technology` | `#052e52` | — |
| Lash and Brow | `salt-program-lash-brow` | `#476f95` | — |
| Machining Technology | `salt-program-machining` | `#c44d00` | — |
| Manufacturing Technology | `salt-program-manufacturing` | `#4a4a4a` (accessible gray, black and white) | — |
| Master Esthetician | `salt-program-esthetician` | `#617670` | — |
| Medical Assistant | `salt-program-medical-assistant` | `#9f000f` | — |
| Nail Technician | `salt-program-nail` | `#134f59` | — |
| Networking and Cybersecurity | `salt-program-cybersecurity` | `#052e52` | — |
| Nursing Assistant | `salt-program-nursing-assistant` | `#5b72b3` | — |
| Pharmacy Technician | `salt-program-pharmacy` | `#235554` | — |
| Phlebotomy | `salt-program-phlebotomy` | `#7d0614` | — |
| Plumbing Apprenticeship | `salt-program-plumbing` | `#144992` | `#b32839` |
| Practical Nursing | `salt-program-practical-nursing` | `#104296` | — |
| Software Development | `salt-program-software` | `#033666` | `#e66912` |
| Surgical Technology | `salt-program-surgical` | `#5c74ab` | — |
| Web and Graphic Design | `salt-program-web-design` | `#113740` | — |
| Welding Technology | `salt-program-welding` | `#005daa` | — |

**Style choices.** `"style"` at the top of `tools/program-colors.json` applies to every page; a program can add its own `"style"` too:

- `"tabs": "folder"` (every page): unselected tabs are filled with the SOFT color, and the selected tab is white and joins its panel. The selected tab also gets a primary-color bar and bold text, because white and SOFT alone are too close to tell apart.
- `"accordions": "soft"` (every page): accordion buttons use the SOFT color.
- `"cards": "outlined"` (Electrical): objective, fact, comparison, image and knowledge-check cards are white with a primary-color outline.

**Add or change a program:**

1. Add or edit the program in `tools/program-colors.json`.
2. Run `node tools/build-program-colors.js`. It rewrites the program colors block near the top of `salt.css` and the style block at the end, and prints a contrast report.
3. Paste the report's ADJUSTED lines (if any) into the pull request.

Accessibility is checked automatically against WCAG 2.2 AA (4.5:1 for text). If a requested color would be hard to read, the script darkens it just enough to pass, uses that version, and notes it in the report and in `salt.css`.

## Authoring rules

- Canvas removes `<button>`, `<input>`, and most scripts from page HTML. Author components with the `<div>` and `<span>` patterns in the showcase page; `salt.js` turns them into real, keyboard-accessible controls when the page loads.
- Every interactive control works with Tab, Enter, and Space. Test new pages with a keyboard and on a phone.
- **Images: put the settings on the frame, not the picture.** When someone replaces a picture in the Canvas editor, Canvas throws away the old `<img>` tag along with its class and caption. The frame `<div>` around it stays. So for a standalone image or an image in a paragraph, put `salt-image-lightbox` and `data-caption` on the frame, and SALT adds `salt-image salt-lightbox` and the caption to whatever picture is inside when the page loads:

  ```html
  <div class="salt-image-container salt-image-center salt-image-lightbox" data-caption="Short caption shown when the image is enlarged.">
    <img src="https://davistech.instructure.com/courses/COURSE-ID/files/FILE-ID/preview" alt="What the image shows." />
  </div>
  ```

  To swap a placeholder, click the picture in the editor and insert the new one from **Images**. Don't delete the picture first, or the editor may remove the frame too. Standalone images show at most 600 pixels wide and 500 pixels tall, keeping their shape; smaller images stay at their real size. Selecting one opens the full-size view. The older pattern (`class="salt-image salt-lightbox"` and `data-caption` on the `<img>`) still works. Image cards, carousels, and the image game keep their own markup.
- Optional settings use `data-` attributes, which Canvas keeps:
  - `data-caption-lines="6"` on `.salt-image-card-grid`: caption lines shown before "Read more".
  - `data-question` and `data-choices-label` on `.salt-id-game`: the question shown for the whole game. Add `data-question` to one `.salt-id-item` to give that item its own question.
  - `data-salt-expand-all` on `.salt-reveal-group`: adds Open all / Close all.
  - `data-salt-filter="Filter components"` on `.salt-table-container`: adds a filter box.
  - `data-title` on `.salt-checklist`: the checklist heading.

## Flip cards

Each card has a **front** (`.salt-flip-front`) and a **back** (`.salt-flip-back`), each with a `.salt-flip-copy` inside. Put cards in a `.salt-flip-carousel` to show one large card at a time, or in a plain `.salt-flip-grid` for a grid of smaller cards.

- **Front:** the main text goes in `<span>`. A second line in `<small>` (a hint, a prompt, or a function) is **optional**. Leave it out and the main text sits centered on its own.
- **Back:** a light tint of the program's accent color with an "Answer" label at the top. The definition goes in `<p>`.
- **Pictures on the back:** put the picture in `<div class="salt-flip-image">` above the definition, or use the picture alone. Any size or shape of picture shrinks to fit the card without cropping. With a definition, the picture is up to 180 pixels tall in a carousel (110 in a grid). Picture only, it's up to 330 pixels (190 in a grid). When any card in a grid has a picture, every card in that grid gets taller so rows stay even. Every picture needs alt text, which screen readers read along with the answer.

```html
<div class="salt-flip" role="button" aria-pressed="false">
    <div class="salt-flip-inner">
        <div class="salt-flip-front">
            <div class="salt-flip-copy"><span>Femur</span> <small>Optional hint or function</small></div>
        </div>
        <div class="salt-flip-back">
            <div class="salt-flip-copy">
                <div class="salt-flip-image"><img src="https://davistech.instructure.com/courses/COURSE-ID/files/FILE-ID/preview" alt="The femur highlighted in the upper leg." /></div>
                <p>The longest, strongest bone in the body.</p>
            </div>
        </div>
    </div>
</div>
```

**Making many picture cards at once:** upload the pictures to the course's **Files**, then give Claude a list of each card's front text, picture link (or file name and link), and definition. Claude builds the `src` from each link and writes the cards.

## Hotspot dots (pop-up notes in text)

A small dot inside a sentence that opens a pop-up note. The note can hold text, a picture, a GIF, a link, or a YouTube video thumbnail, in any mix.

**Two parts, matched by a name** (`data-salt-hotspot`):

```html
<p>... five connected activities.<span class="salt-hotspot" data-salt-hotspot="addie-cycle">Animation: the ADDIE cycle</span> For example, ...</p>

<div class="salt-hotspot-notes">
    <div class="salt-hotspot-content" data-salt-hotspot="addie-cycle" data-title="The ADDIE cycle">
        <img src="https://.../addie-cycle.gif" alt="What the animation shows." data-salt-gif="true" />
        <p>Each stage feeds the next.</p>
    </div>
</div>
```

- **The dot** is a `<span class="salt-hotspot">`. Its text is what screen readers announce ("Animation: the ADDIE cycle"), so write it as a short label; it isn't shown. Each dot's `data-salt-hotspot` name must be unique on the page.
- **The note** is a `<div class="salt-hotspot-content">` with the same name, usually in one `salt-hotspot-notes` block after the paragraphs. `data-title` is the pop-up's heading (optional).
- **Text:** `<p>` paragraphs.
- **Picture:** an `<img>` with alt text. It shrinks to fit (up to 240px tall).
- **GIF:** an `<img>` with `data-salt-gif="true"` (Canvas file links don't end in `.gif`, so SALT needs the attribute). SALT adds a **Pause / Play** button, which WCAG requires for motion longer than 5 seconds. People who've asked their device for less motion see it paused at first.
- **Link:** an `<a href>`. It opens in a new tab.
- **YouTube:** an `<a href>` to a YouTube video. It becomes a thumbnail with a play button and opens YouTube in a new tab. The link text becomes the caption.

**How it works for students**

| | Mouse | Keyboard | Phone or touch screen |
| --- | --- | --- | --- |
| Find it | The dot "breathes" when the pointer is over it | Tab; the dot breathes and gets a focus outline | Tap it |
| Peek | Hover shows the pop-up; it closes when the pointer leaves | | |
| Keep it open | Click: a ring appears around the dot | Enter or Space; Tab moves into the pop-up | Tap: it opens as a panel at the bottom of the screen |
| Close | Click the dot again, the ✕, or anywhere else; or Esc | Esc or the ✕ (focus goes back to the dot) | The ✕ or tap elsewhere |

Only one pop-up is open at a time. With reduced motion, the dot grows instead of breathing. Without JavaScript, the note shows as a callout where it was written.

**Avoid** dots inside flip cards, tabs labels, or other buttons (one click can't do two things), and more than a few dots per paragraph.

## Key takeaway cards

Put two to four `.salt-achievement` cards in a `.salt-achievement-grid` inside a `.salt-achievement-recap` (copy the "Key Takeaways" section of the showcase). When the cards scroll into view, they start face down and flip over one at a time. The section around them can have any `id`. Older pages that use `id="salt-elements-wrapup"` work the same way. The flip happens on its own: it adds no extra stops for the Tab key, and screen readers always read the takeaway text. For people whose device is set to reduce motion, the cards show face up from the start.

## Text that doesn't fit

Most SALT components grow to fit their text. A few have a fixed size: **flip card faces** and the **image game's scenario-and-picture window**. In those, SALT fits the text automatically:

1. **Shrink to fit.** Text gets smaller until it fits, but never below **10 pt**.
2. **Pictures give way.** If the text is already at 10 pt, a picture on the card shrinks (down to 60 pixels tall).
3. **Scroll, never spill.** If it still doesn't fit, the box scrolls inside itself. The layout never breaks.
4. **Review note.** When step 3 happens, teachers and designers (never students) see an orange dashed outline around the box and a note at the top of the page. Students never see either.

The phone is the tightest fit, so these word counts are for phones. Up to the first number, text stays full size. Past the second, it starts to scroll.

| Component | Full size up to | Scrolls after |
| --- | --- | --- |
| Flip card back, grid | about 30 words | about 40 words |
| Flip card back, grid, with a picture | about 25 words | about 35 words |
| Flip card back, carousel | about 60 words | about 100 words |
| Flip card back, carousel, with a picture | about 30 words | about 80 words |
| Flip card front (any) | title of about 8 words, hint of about 15 words | |

Computers have more room (a carousel back holds about 110 words at full size), but write for the phone.

**Combining components** (for example, flip cards inside tabs) squeezes them into a narrower space. Always check those pages on a phone.

## Image / Scenario Game layouts

Each item in a `.salt-id-game` picks its layout from what you put in it, so a designer only changes the HTML. Items in one game can mix layouts. Every item still needs `data-term`, `data-wrong-one`, `data-wrong-two`, and a `.salt-id-explanation`, and a game needs 5–40 items.

| Layout | What to put in the item | What students see |
| --- | --- | --- |
| Image only | `.salt-id-visual` with an `<img>` | The image in the window (select to enlarge), 3 choices below |
| Scenario and image | `.salt-id-visual` with a `<p class="salt-id-scenario">` and an `<img>` | Scenario text above the image, 3 choices below |
| Text only | A `<p class="salt-id-scenario">` (no `.salt-id-visual`, no image) | The scenario fills the window, 3 choices below, no Enlarge button |

```html
<!-- Image only -->
<div class="salt-id-item" data-term="Micron Gauge" data-wrong-one="Compound Gauge" data-wrong-two="Refrigerant Scale">
    <div class="salt-id-visual salt-image-container"><img src="..." alt="..." /></div>
    <p class="salt-id-explanation">Why the answer is right.</p>
</div>

<!-- Scenario and image -->
<div class="salt-id-item" data-term="Micron Gauge" data-wrong-one="Compound Gauge" data-wrong-two="Refrigerant Scale">
    <div class="salt-id-visual salt-image-container">
        <p class="salt-id-scenario"><strong>Job scenario:</strong> ...</p>
        <img src="..." alt="..." />
    </div>
    <p class="salt-id-explanation">Why the answer is right.</p>
</div>

<!-- Text only -->
<div class="salt-id-item" data-term="Micron Gauge" data-wrong-one="Compound Gauge" data-wrong-two="Refrigerant Scale">
    <p class="salt-id-scenario"><strong>Job scenario:</strong> ...</p>
    <p class="salt-id-explanation">Why the answer is right.</p>
</div>
```

Use `class="salt-id-scenario"` for scenario text rather than inline styles: it gets the program colors, sits outside the enlarge button so screen readers read it, and works in the text-only layout. If a game has no `data-question`, image items ask "Which item is pictured?" and text-only items ask "Which answer best fits this scenario?"

## Course home pages

`examples/home-page-plumbing.html` replaces the DesignPLUS home page. Paste it into the HTML editor of the course's Front Page, then change four things (they're listed at the top of the file): the program class, the course code and name, the banner image, and the description and objectives.

What happens on its own when the page loads (nothing to set up per course):

- **Welcome message.** `data-salt-welcome="Welcome {name} to TEPL 1120!"` swaps `{name}` for the student's short name, taken from Canvas itself (no API call). If the name isn't available, such as in the mobile app, the heading reads "Welcome to TEPL 1120!".
- **Module explorer.** `.salt-module-explorer` reads the course's modules through the Canvas API as the signed-in user, so students only see published modules and items, plus their own progress: a green check for finished requirements, an empty circle for unfinished ones, and a lock for locked modules or items. Module buttons are on the left; the selected module's items are on the right. On phones the buttons become a row you swipe sideways. It opens on the first module the student hasn't finished, and remembers the last module picked during the visit. New, renamed, or reordered modules show up without editing the page.
- **Links to this course.** A link with `data-salt-course-path="modules"` always opens this course's Modules page, even after a course copy.
- **Banner from dtc-programs.** Add `data-salt-banner` to the banner and SALT picks the right image saved in `DTC-EdEx/dtc-programs`. It works like a sticky note on a poster: the program's banner is the poster, and a course's own banner, if one exists, goes on top. The program's name (`welding`) comes from the page's `salt-program-welding` class.
  - Course home page: `data-salt-banner="welding-technology/tewg-1200"` uses `programs/welding-technology/banners/tewg-1200.png` if it exists, otherwise the program banner `programs/welding-technology/banners/welding.png`.
  - Student Lounge: `data-salt-banner="welding-technology/student-lounge"` uses `student-lounges/banners/welding.png` if it exists, otherwise the program banner.
  - UDC programs include their folder: `data-salt-banner="udc-programs/weld/<course>"` looks in `programs/udc-programs/weld/banners/`.
  - `.jpg` or `.png`. Names are lowercase with a hyphen: `tewg-1200.png`, not `TEWG 1200.png`. If no file is found, the page keeps the image in its `<img src>`. A new banner shows up about 10 minutes after it's merged. The banner's `alt` text stays as written in the page.
- **Fallback.** If the API can't be reached (for example in some versions of the Canvas mobile app), the text inside the explorer stays: a link to Modules.

The Course Description and Course Objectives use `<details>`, which opens and closes without JavaScript, so they work everywhere, including the mobile app.

### Student Lounge pages

`examples/student-lounge/student-lounge-electrical.html` is the Student Lounge home page. It uses the same title bar, banner, quick links, and welcome card as a course home page, plus folder-style resource **tabs** (a sideways-swipe row on phones): each `.salt-home-tab-panel` becomes one tab, labeled by its `.salt-home-tab-title`, and holds `.salt-home-button` links, which stack full width so a tab can hold any number. Without JavaScript, every panel simply shows in order.

- `data-salt-welcome` can use `{fullname}` (from the Canvas API) or `{name}` (the short name).
- Back to top links (`.salt-home-top a`, `.salt-back-top a`, or any link with `data-salt-top`) scroll smoothly back to the top of the page and move keyboard focus there.
- Canvas's "external site" arrow is hidden on the quick links and resource buttons; its screen-reader text stays.

The other Student Lounge pages are regular SALT pages (`.salt-page`) and introduce these reusable components:

| Component | Markup | Notes |
| --- | --- | --- |
| Contact cards | `.salt-contact-grid` > `.salt-contact-card` with `.salt-contact-role`, `.salt-contact-name`, `.salt-contact-line` (`data-icon="phone"` or `"calendar"`; email is the default icon) | Raised, layered look that lifts on hover. A card with no `<img>` shows the person's initials. Every email link (`mailto:`) gets a copy button to its right that copies the address and shows "Copied!"; nothing to add in the HTML. Add `salt-contact-grid-wide` for side-by-side photo cards. |
| Steps | `<ol class="salt-steps">`, each `<li>` starting with a `<strong>` title | Numbered step cards |
| Alert callout | `.salt-callout.salt-callout-alert` | A callout in the secondary color for important notes |
| Embedded form | `.salt-embed` > `.salt-embed-label` + `<iframe>` | A framed form or guide with a label |
| Button link | `<a class="salt-button-link">` | A single call-to-action button |
