# demo-ui · portfolio template

A portfolio site that builds itself while you scroll: a swarm of cursors flies in, drags a selection box over each block and types the headings. There's a Three.js scene behind it, and it's plain HTML, CSS and JavaScript with no build step.

It's the template version of my own portfolio, [about-shubh.vercel.app](https://about-shubh.vercel.app). The text is placeholders, so you can make it yours.

**Easiest way:** follow [PROMPT.md](PROMPT.md). You give Claude this template and one prompt. It asks about you and sends back your finished site as `portfolio-website.zip`. Then you push it to GitHub and deploy it on Vercel.

## Files

- `index.html`: page structure, SEO tags, Open Graph and JSON-LD
- `style.css`: all styling. Change `--accent` in `:root` to change the colour
- `main.js`: **all the text is in the `CONTENT` object at the top**. Below it are the rendering, the motion, the GitHub widget and the 3D scene
- `vercel.json`: security headers and caching
- `favicon.svg`, `apple-touch-icon.png`, `og-image.png`, `robots.txt`, `sitemap.xml`

Anything set to `'[ADD LATER]'` shows up on the site as a yellow placeholder until you fill it in.

## Run it locally

```bash
python -m http.server 5173
```

Then open http://localhost:5173.

## Deploy on Vercel

1. Push the files to the root of a GitHub repo.
2. On vercel.com: **Add New → Project → Import** the repo.
3. Framework preset: **Other**. Leave the build command and output directory empty.
4. Deploy, then put your real address in `index.html`, `robots.txt` and `sitemap.xml`.

## Libraries (pinned)

- Three.js 0.160.0 (jsDelivr, lazy-loaded once the page is idle)
- GSAP + ScrollTrigger 3.12.5 (cdnjs)
- Lenis 1.1.13 (jsDelivr)

## License

MIT. Use it, change it and ship it. A link back is nice but not required.
