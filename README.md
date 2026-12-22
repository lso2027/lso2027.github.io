# LSO 2027 website: Option B, "Two campuses" (side menu, photo-led)

The landing page shows IIM Bangalore and IISc side by side, each photograph tinted in its institute's color. On computers a fixed side menu holds the LSO logo, the dates and the registration button; on phones it becomes a top bar with a menu. On wide screens the program shows the whole week as one timetable; on phones it shows one day at a time.

## View it

Double-click `index.html`. It opens in your browser. It needs no installation, and works without internet (only the Google Maps links need a connection).

**To publish on GitHub Pages:** put `index.html`, `.nojekyll`, `README.md` and the `css`, `data`, `fonts`, `images` and `js` folders, with their sub-folders as they are, in a public GitHub repository. Then, in the repository, open Settings, then Pages, choose "Deploy from a branch", pick the `main` branch and the `/ (root)` folder, and save. The same files also work on any ordinary web server. Nothing needs to be built or installed.

## Where the content lives

All text, speakers and times are in three files in the `data` folder. Open them in any text editor (Notepad, Notepad++, VS Code), save, and refresh the browser.

| File | What it holds |
|---|---|
| `data/speakers.js` | The speakers |
| `data/schedule.js` | The daily time slots and the program for each day |
| `data/site.js` | Everything else: dates, About text and its bullet points, online preparatory courses, registration, venue, organizers, sponsors, contact, earlier editions |

You never need to touch `css`, `js` or `fonts`. The three layout options read exactly the same data files, so you can copy the `data` folder from one option to another.

## Add a speaker

The speaker cards are switched off for now, and the Speakers section only says "To be announced." To show the cards again, open `index.html`, find the Speakers section, and delete the `To be announced.` line and the two comment lines (`<!--` and `-->`) around the speaker list.

1. Put the photo in `images/speakers/`. A square photo of at least 400 × 400 pixels works best. Use a file name without spaces, such as `jane-doe.jpg`.
2. In `data/speakers.js`, add a block like this (and delete one of the "To be announced" lines):

```js
  {
    name:        "Jane Doe",
    affiliation: "IIT Somewhere",
    photo:       "images/speakers/jane-doe.jpg",
    link:        "https://her-homepage.example.org",
    topic:       "Column generation",
    bio:         "One or two sentences about her."
  },
```

Speakers appear in the order listed. Without a photo, the site shows the speaker's initials. If a face is cut off, add `photoPosition: "50% 20%"` (left–right, then up–down).

**To remove a speaker:** delete the block, or add `hidden: true` inside it to hide it without deleting.

## Change the time slots

`data/schedule.js` has two parts.

**Part 1, `slots`,** is the standard daily timetable: six sessions of 65 min (`s1` to `s6`) from 09:00 to 18:00, with a 25-minute tea break after the first and the fifth session, 10-minute breaks between the other back-to-back sessions, and an 80-minute lunch. Change a time here and it changes on every day that uses that slot:

```js
s1:    { start: "09:00", end: "10:05" },
tea1:  { start: "10:05", end: "10:30", title: "Tea break",   type: "break" },
```

**Part 2, `days`,** lists the sessions of each day. To place a speaker in a slot:

```js
{ slot: "s1", title: "Column generation I", speaker: "Jane Doe", type: "lecture" },
```

- The speaker's name must be written exactly as in `data/speakers.js`. The session then links to the speaker's card, and the speaker's pop-up lists all their sessions.
- Several speakers: `speakers: ["Jane Doe", "John Roe"]`
- A different time on one day only: `{ slot: "s1", start: "09:30", title: "...", type: "lecture" }`
- A session outside the standard slots: `{ start: "17:15", end: "18:00", title: "Poster session", type: "other" }`
- Optional extras: `room: "Lecture Hall 1"` and `details: "Bring a laptop"`
- Session types: `lecture`, `handson`, `talk`, `panel`, `presentations`, `break`, `other`
- Each day has `venue:`. Set it (for example `"IISc Bangalore, Faculty Hall"`) once you know which campus hosts that day.
- Thursday 15 April is marked `breakDay: true`, so it shows as a day without sessions.
- For times like 2:00 pm instead of 14:00, set `timeFormat: "12h"`.

## Other common updates (in `data/site.js`)

- **Open registration:** set `status: "open"` and paste the form link into `url`. After the deadline, set `status: "closed"`.
- **Key dates and fees:** edit `keyDates` and `fees`.
- **Contact email:** fill in `contact.email`. It then appears in the footer and next to every "Contact" link.
- **Organizers:** each person has an affiliation, a photo in `images/organizers/` (optional) and a `link` to their web page, which their name opens.
- **Venue photos:** set `photo` for each campus in `venue`. If the wrong part of the picture shows, add `photoPosition: "50% 0%"` (left–right, then up–down).
- **About bullet points:** edit `highlights`, the intro line and the points shown under the About text. Each point can have an icon: `"trophy"` or `"people"`.
- **Drawing beside About:** `images/valid-inequality.svg`, a dodecahedron with integer points inside and a cutting plane. Its lightness is set by `opacity` under `.about-art` in `css/style.css`.
- **Online preparatory courses:** edit `prepCourses`, the intro line and the list of courses. A course that starts with `Hands-on:` gets a Hands-on label. With an empty list only the intro line is shown; with no intro and no courses the section and its menu link are hidden.
- **Sponsors:** save the logo in `images/logos/` and add a line to the `logos` list:
  `{ name: "Company name", logo: "images/logos/company.png", url: "https://company.example" },`
  `openSlots` sets how many empty "Your logo here" spaces are shown (0 hides them). To add a separate group, such as "Supported by", copy the whole `{ name: "Sponsors", logos: [ ... ] }` block.
- **Logos:** The IIM Bangalore logo is `images/logos/iimb-logo.svg`.

## If the page shows a red message

It means a data file has a typing error, usually a missing comma, quotation mark or bracket. Undo the last change, or press F12, open the Console tab, and look for the line number. Every block in a list needs a comma after its closing `}`.

## Check the "live" program before April

During the school, the site highlights the session that is on now and shows what comes next. To see this ahead of time, add `?preview=` and a date and time (Indian time) to the address, for example:

`index.html?preview=2027-04-13T10:00`

Each section also has its own link for sharing, such as `index.html#program` or `index.html#registration`.

## Still placeholders

- Speakers ("To be announced")
- The registration form link
- A contact email
- The text that search engines and link previews show is at the top of `index.html` (the `<title>` and `description` lines)

## Fonts and images

Fonts: TeX Gyre Pagella for headings and text (GUST Font License) and Inter for labels (SIL Open Font License), stored in `fonts/` so the site looks the same on every computer. The campus photographs and logos are the ones supplied by the organizers. The CiSTUP logo was put back together from the PowerPoint file; that file's font (Abadi) was not available, so the lettering uses a close substitute. Replace `images/logos/cistup-logo.png` if you have an official image.
