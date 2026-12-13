# AchieverCoach Media website

The live website of my video editing agency, **[achievercoachmedia.com](https://achievercoachmedia.com)**.
A fast, hand-built static site: no framework, no build step, no monthly cost. Built with Claude Code.

[![AchieverCoach Media homepage](docs/screenshots/desktop.png)](https://achievercoachmedia.com)

**[▶ Visit the live site](https://achievercoachmedia.com)**

## What's on it

- **Hero with live stats** and an animated line field behind the headline
- **Reels gallery** with filters and a Raw / Edited switch on each reel
- **Before / after** pairs that play the same moment raw and edited
- **Video testimonials and client reviews**
- **Pricing and FAQ**, with every "Book a call" button going to one booking link
- **A small robot companion**: a greeter that walks, waves and talks above the stats, and a corner buddy that comments on whatever you point at and watches videos with popcorn
- **Extra pages**: a free-edit request form (`/trial`), a 60-second editing game (`/play`), a resources library (`/resources`) and a privacy page
- **Short bio links** (`/ig`, `/in`, `/fb`…) that redirect to the homepage with UTM tags, so analytics shows where each visitor came from

## How it's built

| File | Role |
|---|---|
| `content.js` | Every word, video, price, testimonial and review. The only file you edit day to day. |
| `index.html` | Page layout and fixed sections |
| `app.js` | Builds the page from `content.js` |
| `styles.css` | The design (dark theme, Inter + Instrument Serif) |
| `greeter.js`, `buddy.js` | The robot greeter and corner companion |
| `icons.js` | Tool logos as inline SVG |
| `_redirects` | Netlify short links with UTM tags |

Design decisions:
- **Content is data.** All copy and media live in one plain JavaScript object, so updating the site is editing a list, not HTML.
- **No build step.** Plain HTML, CSS and JS load fast and can be deployed by dragging the folder onto Netlify.
- **Video-first but light.** Reels are compressed 720p loops; the page loads the poster first and plays on view.

## Run it locally

```bash
git clone https://github.com/ajayramxai/achievercoachmedia-website.git
cd achievercoachmedia-website
python3 -m http.server 8000
```

Then open http://localhost:8000. The client videos are not in this repository (they are large and belong to the clients),
so the reel tiles show their poster images only. See them on the [live site](https://achievercoachmedia.com).

## Licence

© AchieverCoach Media. All rights reserved. The code is public to show how the site is built; please don't copy the
design, text or media for another site.
