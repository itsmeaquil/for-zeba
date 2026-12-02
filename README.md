# 🎁 Zeba's Surprise Box

Live: https://itsmeaquil.github.io/for-zeba/

A home page of gift tiles. Each surprise **unlocks on its date** (her phone's local time)
and shows a countdown until then.

| File | What it is |
|---|---|
| `index.html` + `hub.js` | Home page with the gift tiles |
| `surprises.js` | **The list of all surprises: the only file you edit to add one** |
| `surprise.html` + `surprise-page.js` | Shows any surprise (`surprise.html?d=2026-12-05`) |
| `love.html` + `script.js` | The first love page (envelope, letter, counter, Yes/No) |
| `common.js`, `style.css`, `surprises.css` | Shared hearts, helpers, styles |

## ➕ Add a new surprise (every weekend)

1. Open `surprises.js`, copy any entry, and change the `date` + text. Each date must be unique.
2. Pick a `type`:
   - `letter`: a love note, with an optional `photo: "photos/5.jpg"`
   - `openwhen`: envelopes ("Open when you miss me", ...)
   - `scratch`: scratch card hiding a message
   - `quiz`: a playful quiz (`answer` is the option's position, starting at **0**)
   - `gift`: a wrapped box that reveals a plan / coupon
   - `link`: opens another page
3. Check it before she can: open `index.html?preview=1` (locally or on the live site).
   Preview mode unlocks everything for that browser tab.
4. Publish:
   ```bash
   git add . && git commit -m "New surprise" && git push
   ```
   The live site updates in about a minute.

> Note: the lock is a cute countdown, not real security. The repo is public, so someone
> technical could read future surprises in `surprises.js`.

## Photos & music
- Photos: put them in `photos/` (resize to ~1000px wide so they load fast on mobile).
- Love-page music: `music/song.mp3`. It starts when she opens the envelope.
