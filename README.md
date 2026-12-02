# 💖 Surprise Love Website

A cute, single-page surprise website for your wife: envelope opening, typewriter love letter,
"days together" live counter, flip-card reasons, polaroid photo memories, and a
"Will you be mine forever?" question where the **No** button runs away 😜.

No build tools needed: just HTML, CSS & JS.

## 1. Personalize it

Open **`script.js`** and edit the `CONFIG` block at the top:

| Setting | What it does |
|---|---|
| `herName`, `hisName` | Names shown on the page |
| `togetherSince` | Your anniversary date `YYYY-MM-DD` (drives the live counter) |
| `letter` | Your love letter (`\n` = new line) |
| `reasons` | One flip card per reason, add as many as you like |
| `memories` | Photos + captions |
| `noTexts`, `finalMessage` | The playful Yes/No messages |
| `music` | Path to an mp3, or `""` to disable |

**Photos:** put them in `photos/` named `1.jpg`, `2.jpg`... (or any name, just match `CONFIG.memories`).
Missing photos show a cute emoji instead, so nothing breaks.

**Music (optional):** put a song at `music/song.mp3`. It starts when she opens the envelope.

Preview locally: just double-click `index.html`.

## 2. Host it free on GitHub Pages

1. Create a GitHub account at https://github.com (if you don't have one).
2. Click **New repository** → name it e.g. `for-you` → set **Public** → **Create repository**.
3. Upload the files:
   - Easiest: on the repo page click **"uploading an existing file"**, drag in
     `index.html`, `style.css`, `script.js`, `.nojekyll`, and the `photos/` and `music/` folders → **Commit changes**.
   - Or with git:
     ```bash
     git init
     git add .
     git commit -m "Surprise for my love"
     git branch -M main
     git remote add origin https://github.com/YOUR-USERNAME/for-you.git
     git push -u origin main
     ```
4. In the repo go to **Settings → Pages**.
   Under **Build and deployment → Source** choose **Deploy from a branch**,
   branch **main**, folder **/ (root)** → **Save**.
5. Wait ~1 minute, refresh the page and your link appears:
   `https://YOUR-USERNAME.github.io/for-you/`

Send her the link 💌

> ⚠️ The repo is public on a free account, so anyone with the link can see the photos.
> Pick photos you're comfortable sharing, and give the repo a non-obvious name.
