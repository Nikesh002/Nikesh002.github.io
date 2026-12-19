# datawithnikesh — Nikesh Thorat's GCP Data Engineering Portfolio & Blog

Personal portfolio and technical blog for **Nikesh Thorat** (Lead / Senior Data Engineer — Google Cloud Professional Data Engineer, Databricks Certified Data Engineer Professional, Claude Certified Architect).

Built with **Astro 5**, **Markdown/MDX**, and **Tailwind CSS v4** — 100% static, fast, SEO-ready, and free to host on GitHub Pages or Cloudflare Pages.

## Live Features

- **Editorial Dark / Light Theme** with alternating rounded bands and dual-theme syntax highlighting
- **Blog & Article Reader** (`/blog/`) with topic filtering, sticky numbered Table of Contents, code Copy buttons, course progress bars, OpenGraph / `BlogPosting` JSON-LD SEO, and optional free **Giscus** (GitHub Discussions) comments
- **Instant Search Modal** (`/` or `Ctrl+K`) powered by a build-time `/search-index.json`
- **Portfolio Pages**: Homepage (`/`), Experience & Verified Certifications (`/about/`), Free GCP Tracks (`/courses/`), Open-Source Kits (`/resources/`), and Contact (`/contact/`)
- **Auto-Syndication**: `/rss.xml`, `/sitemap-index.xml`, and `/robots.txt`
- **Free Browser CMS**: Pre-configured `.pages.yml` for [Pages CMS](https://app.pagescms.org)
- **Automated Free Deployment**: `.github/workflows/deploy.yml` for GitHub Pages (`https://nikesh002.github.io/`)

## Local Commands

```powershell
npm install                                      # Install dependencies
npm run dev                                      # Start local dev server
npm run new-post -- "Your New Article Title"     # Create a new Markdown draft
npm run build                                    # Build static site into dist/
npm run preview                                  # Preview built site locally
```

## Updating Content

- **Bio, Experience, Certifications, Courses, Resources & Social Links:** Edit `src/config/site.ts`
- **New Blog Posts:** Run `npm run new-post -- "Title"` or add `.md` / `.mdx` files in `src/content/blog/` (set `draft: false` to publish)
- **Post Images:** Place images in `public/images/posts/` and link as `/images/posts/your-image.png`
- **Full Blogging & Maintenance Guide:** See [PUBLISHING.md](./PUBLISHING.md)
