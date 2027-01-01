---
name: blog-writing
description: Draft, review, and add concise bilingual posts to the HumblePiano blog
---

# Blog writing

## Start with the user's content input

Before drafting a post, ask for content input. Offer two ways to proceed:

- The user provides the complete copy.
- The user gives a general direction, such as topic, audience, tone, purpose, or faith perspective.

If the input is broad, ask only for missing details that materially affect the post. Never infer the post topic from the HumblePiano brand name; the blog is not inherently about pianos.

## Draft and review

- Preserve the user's subject, intent, and requested tone. Keep drafts concise.
- The app supports English and Dutch. Draft both versions and keep their meaning aligned.
- Show the complete English and Dutch draft for review before adding it to the app. Apply requested revisions first.
- Do not invent personal experiences, claims, quotations, or sources.

## Integrate a reviewed post

- Use a unique, lowercase, kebab-case slug.
- Add title, summary, paragraph text, and emphasis fragments to both locale files under `blog.posts`.
- Register the slug and matching locale keys in `project-vue/src/data/blogPosts.ts`.
- Use `{strong}`, `{italic}`, and `{accent}` placeholders in paragraph messages. Register matching `strongKey`, `italicKey`, and `accentKey` values in the paragraph record as needed.
- `BlogView.vue` renders placeholders with Vue I18n's `I18nT` component. Keep copy as plain text; do not use `v-html`, raw HTML in locale messages, or a Markdown dependency.
- Use emphasis for meaning, not decoration: bold a key idea, italicize a brief aside or reflective phrase, and use the accent style sparingly.
- Avoid decorative assets and external image dependencies. Let the existing ink/paper contrast, semantic accent colors, bold, and italics carry the design.
- Keep all color values and concrete sizes in `project-vue/src/styles/tokens.css`; use semantic tokens in feature CSS.

## Validate

- Check that English and Dutch contain the same intended information and every referenced message key exists.
- Run `npm run test:unit -- --run` and `npm run build` from the repository root when post integration changes code or UI. Run `npm run lint` when relevant.
- Do not commit or publish without explicit user approval.
