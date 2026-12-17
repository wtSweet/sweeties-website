# The Sweeties website

The website for The Sweeties, live at [thesweetiesband.com](https://www.thesweetiesband.com/).

It's a single page built with [Vite](https://vite.dev/) and plain JavaScript and CSS.

## Running it locally

You need [Node.js](https://nodejs.org/) 20.19 or later in the 20.x line, or 22.12 or later.

```sh
npm install
npm run dev
```

Open the address it prints. The page reloads as you save changes.

To check the production version before it goes live:

```sh
npm run build
npm run preview
```

## Updating the site

Nearly everything on the page is in [`src/main.js`](src/main.js). Styles are in [`src/style.css`](src/style.css), and the browser tab title and search description are in [`index.html`](index.html).

### Shows

Add an entry to `ALL_SHOWS`:

```js
{
  iso: '2027-01-22',
  date: 'January 22nd',
  year: '2027',
  city: 'Madison, WI',
  venue: 'Venue name',
  href: 'https://example.com/tickets',
},
```

- `iso` must be year-month-day, with two digits for the month and day (`2027-04-14`, not `2027-4-14`).
- `date` and `year` are the text visitors see, so make sure they match `iso`.
- Leave `href` as `''` to hide the Tickets button.
- Shows appear in the order they're listed, so keep the soonest first.
- Shows disappear on their own the day after they happen (Central time). When none are left, the page says to check back soon.

### A new release

1. Add the cover art to `public/images/`.
2. In the `listen` section, update the title, tagline, cover image and its `alt` text, and release date.
3. Update the songs and Spotify links in `TRACKS`.
4. Update the band bio in the `about` section if it mentions the latest release.

### Links and email

- `MUSIC_LINKS`: streaming services
- `SOCIALS`: social media accounts
- `EMAIL`: contact address

Icons come from [Simple Icons](https://simpleicons.org/). To add a new service, import its icon at the top of the file.

### Photos and video

Put files in `public/images/` and refer to them as `/images/filename.jpg`. When you swap a photo, update its `alt` text too.

## Publishing

Pushing to `main` updates the live site automatically. Work on a branch and check it locally first, then merge it into `main` when it's ready.
