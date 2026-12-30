# Portfolio website

Plain HTML, CSS and JavaScript. No build step: open `index.html` in a browser to see it.

| File | What it holds |
|---|---|
| `projects.js` | All project content, plus the CV and portrait settings |
| `index.html` | Hero, about, experience, publications, skills, contact |
| `project.html` | One template for every project page (no content) |
| `styles.css` | Design; the colours are at the top |
| `assets/` | Images, clips, CV |

## Add a project
1. Put images or clips in `assets/`.
2. In `projects.js`, copy one `{ ... }` block and paste it where it should appear.
3. Give it a new `id` and change the text. `featured: true` makes it a large row.
4. Commit and push.

## Add the CV and portrait
Put the files in `assets/` and set `cv` and `portrait` at the top of `projects.js`.
The button and the photo appear once they are set.

## Videos
- Background reel on the home page: replace `assets/showreel.mp4` and `assets/showreel.jpg`.
- Project clip: make it the first `media` entry of the project. It then plays on the home page and on the project page.
- Keep clips short and silent: 5-10 s and under 2 MB each, 15-25 s and under 5 MB for the reel.

## Prepare media
    ffmpeg -i in.mp4 -an -vf "scale=960:-2,fps=24" -t 8 -crf 28 -movflags +faststart -pix_fmt yuv420p out.mp4
    magick photo.jpg -auto-orient -resize 1600x -strip -quality 82 photo.webp

The font is Archivo (SIL Open Font License, see `fonts/OFL.txt`).
