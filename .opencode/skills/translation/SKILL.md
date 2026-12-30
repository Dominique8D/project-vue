---
name: translation
description: Translate bilingual Vue UI copy or Dutch and English documentation manually with term feedback or automatically with final human review
---

## Choose the translation scope and mode

1. Use **Manual** or ask the human to choose **Manual** or **Automatic**.
2. For UI copy, include the matching keys and visible context in `project-vue/src/i18n/locales/en.ts` and `project-vue/src/i18n/locales/nl.ts`.
3. For documentation, keep the source and both target posts or sections aligned. Before translating, show the human the outline and any choices that affect meaning.
4. Use **Manual** for UI copy and short copy. Use **Automatic** for full drafts that the human wants to review after translation.

## Manual translation workflow

1. Read the relevant source copy and identify ambiguous terms, names, proper nouns, technical terms, and culturally specific phrasing.
2. Preserve meaning and tone; do not silently translate a brand name or project-specific term.
3. For each term that needs a choice, present the source phrase, recommended English or Dutch translation, reason, surrounding context, and a brief alternative when meaning could materially change.
4. Ask for feedback before applying UI copy. Do not collapse distinct review decisions into one confirmation.
5. Record accepted terms and use them consistently.
6. Apply approved UI copy only after visible strings are reviewed.

For documentation, do not ask for review of every common word. Summarize the outline first and show the final copy by section or paragraph.

## Automatic translation workflow

1. Translate the source copy in one complete draft.
2. Preserve headings, formatting, links, code examples, code terms, and the intended level of detail.
3. Do not add facts, sources, experiences, or project behavior not supported by the source.
4. Present both target-language results for a focused final review.
5. Ask whether to revise terms, tone, or passages. Do not mark the translation complete until corrections are applied or the human confirms the draft.

## Project integration

1. Check `.opencode/skills/project-workflows/SKILL.md` for project conventions.
2. UI copy:
   - update matching keys in both locale objects;
   - use `useI18n().t()` or template `$t` for visible copy;
   - keep `SUPPORTED_LOCALES`, the locale switcher, and `document.documentElement.lang` synchronized;
   - preserve keyboard access, visible focus, contrast, and reduced motion.
3. Documentation:
   - keep Dutch and English content aligned;
   - keep filenames, titles, navigation, and registrations aligned if localization infrastructure is present;
   - run relevant documentation-link checks if the repository provides one.

## Validation

- Verify both language versions contain the same intended information and contain no untranslated source copy unless a code term or name is intentionally retained.
- Verify UI keys and navigation or documentation registrations.
- Run `npm run test:unit -- --run` and `npm run build` from the repository root for UI or integration changes.
- Run `npm run lint` when relevant.
- Do not commit, deploy, or publish without explicit user approval.
