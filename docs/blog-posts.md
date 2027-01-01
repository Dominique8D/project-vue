# Blog posts

## Architecture

The blog is a static, local feature with no CMS or post-specific image assets.
`/blog` renders the index and `/blog/:slug` renders an article through
[`BlogView.vue`](../project-vue/src/views/BlogView.vue). Route names and paths
live in [`routeConstants.ts`](../project-vue/src/router/routeConstants.ts);
[`routes.ts`](../project-vue/src/router/routes.ts) uses those constants for the
router and derives the header navigation links.

[`blogPosts.ts`](../project-vue/src/data/blogPosts.ts) is the post registry.
Each post has a unique, URL-safe slug, locale keys for its title and summary,
and paragraph records that point to Vue I18n message keys. Unknown slugs render
a localized not-found state. The registry is empty until a reviewed post is
added; the index shows a localized empty state meanwhile.

## Localized content and formatting

Add matching English and Dutch content to
[`en.ts`](../project-vue/src/i18n/locales/en.ts) and
[`nl.ts`](../project-vue/src/i18n/locales/nl.ts). A paragraph message may use
the `{strong}`, `{italic}`, and `{accent}` placeholders. Point its record in
`blogPosts.ts` at the matching paragraph and fragment keys:

```ts
{
  key: 'blog.posts.example.paragraph',
  strongKey: 'blog.posts.example.strong',
  italicKey: 'blog.posts.example.italic',
  accentKey: 'blog.posts.example.accent',
}
```

`BlogView.vue` renders those placeholders with Vue I18n's `I18nT` component and
semantic `<strong>`, `<em>`, and accent spans. Keep content as text and do not
use `v-html` or embed HTML in locale strings.

The blog styling uses alternating ink-and-paper index cards, an ink article
card, and text emphasis rather than decorative assets. Add palette values and
sizes only in [`tokens.css`](../project-vue/src/styles/tokens.css); feature
styles use semantic custom properties from that file. Accent and status colors
have light- and dark-theme values.

## Writing workflow

Use `/write-blog-post` or the matching blog-writing skill. Start by asking the
user for input: they can provide the full copy or give a general direction.
Do not infer a subject from the HumblePiano brand name. Draft English and Dutch
copy, show both for review, then add the approved post to the locale files and
registry. Keep posts concise, use bold/italic/color emphasis sparingly for
meaning, and avoid post-specific images or other heavy assets.

## Tests and checks

[`BlogView.spec.ts`](../project-vue/src/__tests__/BlogView.spec.ts) keeps brief
English and Dutch example posts as test-only fixtures. They verify slug
navigation, localized copy, safe rich-text rendering, and the back link.

Run the relevant checks from the repository root:

```sh
npm run test:unit -- --run
npm run build
npm run lint
```
