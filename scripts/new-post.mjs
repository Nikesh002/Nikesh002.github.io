import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const rawTitle = args.join(' ').trim();

if (!rawTitle) {
  console.error('Usage: npm run new-post -- "Your Blog Post Title"');
  process.exit(1);
}

const slug = rawTitle
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/(^-|-$)/g, '');

const today = new Date().toISOString().slice(0, 10);
const targetDir = path.resolve(process.cwd(), 'src', 'content', 'blog');
const targetPath = path.join(targetDir, `${slug}.md`);

if (fs.existsSync(targetPath)) {
  console.error(`Post already exists: ${targetPath}`);
  process.exit(1);
}

const safeTitle = rawTitle.replace(/"/g, '\\"');
const template = `---
title: "${safeTitle}"
description: "Write a crisp 1-2 sentence summary for SEO, LinkedIn previews, and article cards."
pubDate: ${today}
category: "BigQuery"
tags: ["BigQuery", "GCP", "Data Engineering"]
readingTime: "8 min read"
featured: false
draft: true
repoUrl: "https://github.com/Nikesh002"
---

Start with the real production problem or architecture trade-off this article solves.

## Why This Matters in Production

Explain the context, failure mode, or cost driver clearly.

> **Key takeaway:** Summarize the most actionable rule of thumb for readers skimming the post.

## Architecture & Implementation

\`\`\`sql
-- Replace with runnable BigQuery SQL, Python/Beam, dbt, or Terraform
SELECT CURRENT_TIMESTAMP() AS generated_at;
\`\`\`

## Key Trade-Offs & Checklist

| Option | Pros | Watch-Outs |
| --- | --- | --- |
| Approach A | Fast to implement | Higher scan cost at scale |
| Approach B | Partition-pruned & predictable | Requires upfront schema design |

## Next Steps

- Link to companion GitHub repository or related article.
- Change \`draft: true\` to \`draft: false\` when ready to publish!
`;

fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(targetPath, template, 'utf8');

console.log(`Created draft post: src/content/blog/${slug}.md`);
console.log('1. Edit the file and preview locally with: npm run dev');
console.log('2. Set draft: false when ready, then git commit & git push to publish.');
