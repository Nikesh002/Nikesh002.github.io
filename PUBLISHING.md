# Blogging & Maintenance Guide (100% Free Stack)

This site is built around standard Markdown files and static deployment so you can write, update, and publish articles for **$0/month** with zero database or server maintenance.

---

## 1. Two Easy Ways to Write & Publish a New Post

### Option A — From Your Computer (Fastest for Code-Heavy Posts)
1. Generate a ready-to-edit draft with today's date and valid SEO frontmatter:
   ```powershell
   npm run new-post -- "BigQuery Search Indexes in Production"
   ```
2. Open the newly created file in `src/content/blog/bigquery-search-indexes-in-production.md`.
3. Preview locally while writing:
   ```powershell
   npm run dev
   ```
4. When ready to publish, change `draft: true` → `draft: false`, then commit and push:
   ```powershell
   git add .
   git commit -m "Publish: BigQuery Search Indexes in Production"
   git push
   ```
   GitHub Actions (`.github/workflows/deploy.yml`) automatically rebuilds and publishes to `https://nikesh002.github.io/` in ~1 minute, updating `/blog/`, topic counts, `/search-index.json`, `/rss.xml`, and `/sitemap-index.xml`.

### Option B — From Any Browser with Pages CMS (Free Web Editor, No VS Code Needed)
This repo includes `.pages.yml`, pre-configured for **Pages CMS** (`https://app.pagescms.org` — 100% free, open source):
1. Once your code is pushed to GitHub, visit [app.pagescms.org](https://app.pagescms.org) and sign in with GitHub.
2. Select your repository (`Nikesh002/Nikesh002.github.io`).
3. Click **Blog Posts → Add an entry**, write in the rich Markdown editor, upload diagrams directly to `public/images/posts/`, and click **Save**.
4. Pages CMS commits straight to GitHub, which automatically triggers deployment.

---

## 2. Adding Diagrams & Images to Posts

1. Save images (PNG/WebP/SVG) into `public/images/posts/` (e.g., `public/images/posts/dataflow-arch.png`).
2. Reference them in any Markdown post:
   ```markdown
   ![Pub/Sub to Dataflow streaming architecture](/images/posts/dataflow-arch.png)
   ```

---

## 3. Updating Your Bio, Experience, Certs, Courses, or Links

Everything lives in one file: **`src/config/site.ts`**.
- `SITE.author` → headline, bio, email, LinkedIn, GitHub, credentials
- `EXPERIENCE` → add new roles/projects at the top of the array
- `CERTIFICATIONS` → add new Credly/cloud badges
- `COURSES` & `RESOURCES` → add tracks and open-source kits

---

## 4. Free Audience Growth Upgrades (Optional, Zero Cost)

- **Free Article Comments (Giscus — GitHub Discussions):**
  1. Enable **Discussions** in your GitHub repo settings.
  2. Visit [giscus.app](https://giscus.app), enter `Nikesh002/Nikesh002.github.io`, and copy `data-repo-id` and `data-category-id`.
  3. Paste them into `SITE.comments` in `src/config/site.ts` and set `enabled: true`. Comments automatically match dark/light mode!
- **Free Newsletter & Contact Delivery (FormSubmit — Active Out of the Box!):**
  - All 5 **Subscribe** forms and the **Contact** form post directly via AJAX to **FormSubmit** (`https://formsubmit.co/ajax/thoratnikesh@gmail.com`, \$0 forever, no account required).
  - **One-time activation:** Submit your own email once on `https://nikesh002.github.io/#newsletter`, open the activation email in `thoratnikesh@gmail.com`, and click **Activate Form**. From that moment on, every subscriber and contact inquiry lands straight in your inbox.
  - **Optional upgrade for automated bulk email blasts:** Create a free **Buttondown** (`buttondown.com`) or **Kit** (`kit.com`) account and switch `SITE.newsletterDelivery.provider` in `src/config/site.ts`.
- **Free Privacy-Friendly Analytics:**
  - **Cloudflare Web Analytics** (free, no cookies) or **Google Search Console** (free — submit `https://nikesh002.github.io/sitemap-index.xml` so Google indexes every new article fast).
