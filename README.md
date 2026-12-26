# yourname. — Graphic Design Portfolio

A one-page graphic-design portfolio built with **plain HTML, CSS and vanilla JavaScript**. No frameworks, no build tools, no jQuery.

## File structure

```
index.html          # markup for all sections
css/style.css       # styles (variables -> base -> layout -> components -> sections -> responsive)
js/main.js          # nav, scroll-spy, reveal, lightbox, testimonial slider, back-to-top
assets/images/      # (optional) put your own local images here
README.md
```

## Run it

Just open `index.html` in a browser, or serve the folder locally:

```bash
# any static server, e.g.
npx serve .
# or
python -m http.server
```

## Change the colors

All colors are CSS variables in `:root` at the top of `css/style.css`. Edit them there and nothing else needs to change — the whole site reads from these variables (no hard-coded colors elsewhere).

| Variable | Default | Used for |
| --- | --- | --- |
| `--brand` | `#004AAA` | Buttons, lines, dots, accents |
| `--brand-light` | `#4F8CE6` | Text/accents **on dark** backgrounds only |
| `--dark` | `#2f2e2d` | Hero, capabilities, contact, footer, header |
| `--dark-2` | `#262524` | CTA band, back-to-top button |
| `--light` | `#f5f5f5` | Light backgrounds and text on dark |
| `--light-2` | `#ebebeb` | Cards, testimonial section |
| `--text-muted-on-dark` | `rgba(245,245,245,0.6)` | Muted text on dark |
| `--text-muted-on-light` | `#6b6a69` | Muted text on light |

> No pure `#000` or `#fff` is used anywhere, by design.

## Change the content

Everything is in `index.html`. Search for `TODO` comments to find the placeholders you should replace:

- **Name / logo:** `.logo` text (`yourname.`) and the hero "Hello, I'm …".
- **Hero headline:** `.hero__title`.
- **Email:** every `hello@yourname.com` (contact section + `mailto:` links).
- **Phone:** the `tel:` link in the contact row.
- **Social URLs:** the `href="#"` links in the header socials and the contact "Social" row.
- **CV:** the `Download CV` button points to `assets/JohnDoe-CV.pdf` — add your file or change the path.
- **Work / Education / Capabilities / Works / Testimonials:** edit the text directly in their sections.

## Change the images

Images currently load from Unsplash URLs. To use your own:

1. Drop files into `assets/images/`.
2. Replace each `src="https://images.unsplash.com/..."` with `src="assets/images/your-file.jpg"`.
3. Keep the `width`/`height` (or update them) so there is no layout shift.

The capabilities background is set in CSS (`.capabilities__bg`). Replace its `background-image: url(...)` too.

## Project modal (per-project details + image slider)

Clicking any work card opens a modal with a **description**, a **live-project link**, and an **image slider** (prev/next buttons, dots, keyboard arrow keys, and a focus trap).

Edit the content in `js/main.js` — find the `PROJECTS` object near the top of the project-modal module. Each entry looks like:

```js
"city-building": {
  title: "City Building",
  category: "Branding",
  desc: "Short description of the project…",
  link: "#",              // TODO: real live URL
  images: [
    { src: "assets/images/city-1.jpg", alt: "…" },
    { src: "assets/images/city-2.jpg", alt: "…" }
  ]
}
```

- The key (`"city-building"`) must match the card's `data-project` attribute in `index.html`.
- Add or remove `images` entries to change how many slides a project has (one image = no arrows/dots shown).

## Notes

- Mobile-first, tested to work from 320px up with no horizontal scroll.
- Respects `prefers-reduced-motion` (reveals and smooth scrolling are disabled).
- Keyboard accessible: visible focus states, project modal traps focus and closes on `Esc` (arrow keys move the image slider), testimonial slider supports arrow keys and swipe.