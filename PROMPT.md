# Build your own portfolio from this template

This repo is the template behind my portfolio ([about-shubh.vercel.app](https://about-shubh.vercel.app)): the site that builds itself while you scroll, with the cursors drawing every block in.

You don't need to edit any code yourself. You give Claude this template and the prompt below. Claude asks you about yourself, writes your version of the site and sends it back as one zip. Then you push it to GitHub and put it live on Vercel. All of it is free.

Template repo: **https://github.com/dev-shubh-madara/demo-ui**

---

## Quick steps

1. **Download the template.** Open https://github.com/dev-shubh-madara/demo-ui, click the green **Code** button, then **Download ZIP**. You get `demo-ui-main.zip`.
2. **Open Claude** at [claude.ai](https://claude.ai) and start a new chat.
3. **Attach `demo-ui-main.zip`** and **paste the prompt** from the next section. Send it.
4. **Answer Claude's questions.** It asks them one group at a time.
5. **Download `portfolio-website.zip`** when Claude sends it.
6. **Extract it and push it to your own GitHub repo** (commands below).
7. **Deploy on Vercel** (steps below). Your site is live.

---

## The prompt

Copy everything inside the box.

```text
I attached demo-ui-main.zip. It is a portfolio website template from
https://github.com/dev-shubh-madara/demo-ui
It is plain HTML, CSS and JavaScript with no build step. All visible text
lives in the CONTENT object at the top of main.js.

If the zip is not attached, stop and ask me to attach it first.

Turn this template into MY portfolio. Work in three steps.

STEP 1: ASK ME FIRST
Do not write any code yet. Ask me these questions one group at a time and
wait for my answer before the next group:

1. My full name, and how to split it on the big hero heading (line 1 and
   line 2). A nickname or handle, if I have one.
2. Two or three letters for the logo mark, and one word for the brand
   next to it (this word is also the big word in the footer).
3. Three short words for what I am (for example: Student, Developer,
   Designer) and a status line (for example: Open to internships).
4. My college or company, my city, and my main skills for the small line
   under the hero. 3 to 5 words for the rotating line "I build ...".
5. About me: a few sentences. If I give rough notes, tidy the grammar but
   keep my voice and my facts.
6. Skills: my core skills, and the tools I have used hands-on, grouped.
7. Projects: for each one the name, what kind of project it is, 1 to 2
   sentences on what it does, tech tags, the repo link and the live link
   if there is one. Ask which ones are featured.
8. Journey: 3 or 4 steps from where I started to where I am now.
9. Contact: email, LinkedIn link, GitHub username. Ask if I have a resume
   PDF or a photo to attach.
10. Accent colour (a hex code or a colour name). If I skip it, keep the
    template colour.
11. The web address I want, for example myname.vercel.app.

When you have everything, show me a short summary and wait for my OK.

STEP 2: BUILD IT
- Put my text into the CONTENT object in main.js.
- Update index.html to match: <title>, meta description, Open Graph and
  Twitter tags, the JSON-LD block, the canonical URL, the hero text that is
  copied there for fast loading, and the noscript links.
- Put my web address in robots.txt and sitemap.xml too.
- Set my accent colour with --accent in :root in style.css.
- Keep the scroll build effect, the cursors, the 3D scene, all animation
  code, the library versions and vercel.json exactly as they are.
- Never invent anything: no fake projects, numbers, reviews or links. If I
  skipped something, leave it as '[ADD LATER]' so it shows as a placeholder.
- If I attached a resume, save it as resume.pdf and set links.resume to
  'resume.pdf'. If I attached a photo, save it in assets/ and point
  person.avatar to it.
- If you can run code, make a new og-image.png (1200 x 630) with my name.
  If you can't, keep the old one and tell me.
- Check that main.js has no syntax errors.

STEP 3: SEND IT
Send me exactly ONE file named:  portfolio-website.zip
Inside the zip, the files must sit at the top level (index.html, main.js,
style.css, vercel.json and the rest), not inside an extra folder.
Under the file, list what you changed and anything still marked
[ADD LATER].
```

If Claude says it can't make a zip file, ask it to send every file one by one, and save them yourself with the same names in one folder.

---

## Extract the zip

**Windows:** right-click `portfolio-website.zip` → **Extract All** → **Extract**. Or in PowerShell:

```powershell
Expand-Archive portfolio-website.zip -DestinationPath portfolio-website
cd portfolio-website
```

**Mac / Linux:**

```bash
unzip portfolio-website.zip -d portfolio-website
cd portfolio-website
```

Check it: you should see `index.html` directly inside the `portfolio-website` folder.

Want to see it before you push? Run `python -m http.server 5173` in that folder and open http://localhost:5173.

---

## Push it to your own GitHub repo

1. Go to https://github.com/new
2. Name the repo, for example `my-portfolio`. Keep it **Public**. Don't tick "Add a README".
3. Click **Create repository**.
4. In the `portfolio-website` folder, run these. Change `YOUR-USERNAME` and `my-portfolio` to yours:

```bash
git init
git add .
git commit -m "first version of my portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/my-portfolio.git
git push -u origin main
```

The first push asks you to sign in to GitHub. On Windows a browser window opens for it.

Don't have Git? Get it from https://git-scm.com/downloads, then open a new terminal.

---

## Deploy on Vercel

1. Go to https://vercel.com and sign in with your GitHub account.
2. Click **Add New → Project**.
3. Find `my-portfolio` in the list and click **Import**.
4. **Framework Preset:** Other. Leave the build command and output directory empty.
5. Click **Deploy**.

After about a minute Vercel shows your link, something like `my-portfolio.vercel.app`. If it's different from the address you gave Claude, change it in `index.html`, `robots.txt` and `sitemap.xml`, then push again:

```bash
git add .
git commit -m "fix site address"
git push
```

Every push after this updates the live site by itself.

---

## Changing things later

Open `main.js` and edit the `CONTENT` object at the top. That's where all the text lives. Push, and Vercel redeploys.

Made by [Shubh](https://github.com/dev-shubh-madara). If you get stuck, DM [@voderon.dev](https://instagram.com/voderon.dev) on Instagram.
