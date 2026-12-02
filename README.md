# FastFoodExplain

**Understanding Fast Food, One Bite at a Time.**

FastFoodExplain is an independent, informational website that explains fast
food in plain American English for a U.S. audience: what fast food is, its
main types, its history, how it differs from junk food, and how to
understand fast food nutrition.

- **Stack:** plain HTML5 + one shared CSS file + one small vanilla
  JavaScript file (progressive enhancement only — every page is fully
  readable with JavaScript disabled). No framework, no build step.
- **Target deployment:** Vercel (Hobby / Free plan) as a static site at
  `https://fastfoodexplain.vercel.app/`

## Pages

| URL | Page |
| --- | --- |
| `/` | What Is Fast Food? Definition, Types and Examples |
| `/types-of-fast-food/` | Types of Fast Food: Popular Categories and Examples |
| `/history-of-fast-food/` | History of Fast Food: Origins and Evolution |
| `/fast-food-vs-junk-food/` | Fast Food vs Junk Food: Differences Explained |
| `/fast-food-nutrition/` | Fast Food Nutrition: Calories, Ingredients and Facts |

## Project structure

```
index.html                    Homepage
types-of-fast-food/index.html
history-of-fast-food/index.html
fast-food-vs-junk-food/index.html
fast-food-nutrition/index.html
styles.css                    Shared stylesheet for all pages
script.js                     Mobile menu toggle + back-to-top (optional enhancement)
favicon.svg                   SVG favicon
sitemap.xml                   Static sitemap with the 5 canonical URLs
robots.txt                    Allow all + sitemap reference
images/                       Local food photography (Unsplash), descriptive filenames
```

## Local preview

No build is required. Serve the folder with any static file server, for
example:

```bash
npx serve .
# or
python3 -m http.server 8000
```

Then open `http://localhost:8000/` (or the port shown).

## Deploying to Vercel (static)

### Option A — Import from a Git repository (recommended)

1. Push this project to a GitHub, GitLab or Bitbucket repository.
2. Sign in at [vercel.com](https://vercel.com) and click
   **Add New → Project**.
3. Import the repository and configure it as a static site:
   - **Framework preset:** Other
   - **Build command:** *(leave empty — no build step)*
   - **Output directory:** *(leave empty / project root)*
   - **Install command:** *(leave empty)*
4. Set the **Project Name** to `fastfoodexplain`. If the name is taken,
   choose a close variant (for example `fast-food-explain`); the deployment
   URL becomes `https://<project-name>.vercel.app/`.
5. Click **Deploy**. No environment variables are required.
6. After deployment, verify:
   - All five pages load over HTTPS.
   - `https://<your-domain>/sitemap.xml` lists the five canonical URLs.
   - `https://<your-domain>/robots.txt` allows crawling.
   - If you deploy under a different domain than
     `fastfoodexplain.vercel.app`, update the canonical URLs, Open Graph
     URLs, JSON-LD URLs, `sitemap.xml` and `robots.txt` to the real domain
     (search the project for `fastfoodexplain.vercel.app` and replace it),
     then redeploy.

### Option B — Vercel CLI

```bash
npm install -g vercel
vercel link        # link or create the project (name: fastfoodexplain)
vercel --prod      # production deployment (static, no build)
```

### Option C — Drag and drop

On the Vercel dashboard, use **Add New → Project → Deploy** with a folder
upload (or `vercel deploy` from this directory): upload the project folder
as-is. The folder root is the web root; `index.html` is the homepage and
each subfolder's `index.html` serves its page.

## Notes

- The site is an independent educational resource and is not affiliated
  with any restaurant chain; this disclaimer also appears in the footer of
  every page.
- Photography is stored locally under `images/` with descriptive filenames
  and alt text; no restaurant logos or branded packaging are used.
- Structured data (Organization, WebSite, Article, BreadcrumbList) is
  inlined in each page's `<head>` and matches the visible content.
