---
mode: agent
description: Draft, review, and add a concise bilingual blog post
---

Use the `blog-writing` skill for this project.

Start by asking the user for content input. Offer either:

1. They provide the full copy.
2. They give a general direction, including any relevant topic, audience, tone, purpose, or faith perspective.

Do not infer the subject from the HumblePiano name; the blog is not inherently about pianos. Once the user provides input, draft concise, meaning-aligned English and Dutch versions and show both for review before integrating them.

For approved copy, add matching locale keys and a slug entry in `project-vue/src/data/blogPosts.ts`. Use the existing `I18nT` paragraph placeholders for bold, italic, and accent emphasis. Keep content as plain text; do not use `v-html`, raw HTML, Markdown dependencies, or post-specific image assets. Follow `docs/blog-posts.md` and preserve the current route, styling, and localization patterns.
