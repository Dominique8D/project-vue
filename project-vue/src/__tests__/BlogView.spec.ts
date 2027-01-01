import { describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { createMemoryHistory, createRouter } from 'vue-router'
import BlogView from '../views/BlogView.vue'
import { APP_ROUTES } from '../router/routes'
import en from '../i18n/locales/en'
import nl from '../i18n/locales/nl'

const TEST_COPY = {
  blogTitle: 'Blog',
  practiceTitleEn: 'Small practice, steady progress',
  practiceTitleNl: 'Kleine oefening, gestage vooruitgang',
  practiceSummaryEn: 'A tiny ritual can make the piano feel welcoming again.',
  practiceBodyEn: 'Choose one short phrase, play it slowly, and celebrate showing up.',
  practiceStrongEn: 'one short phrase',
  practiceItalicEn: 'slowly',
  practiceAccentEn: 'showing up',
  practiceBodyTemplateEn: 'Choose {strong}, play it {italic}, and celebrate {accent}.',
  practiceSummaryNl: 'Een klein ritueel laat de piano weer uitnodigend voelen.',
  practiceBodyTemplateNl: 'Kies {strong}, speel het {italic} en vier {accent}.',
  practiceStrongNl: 'een kort stukje',
  practiceItalicNl: 'langzaam',
  practiceAccentNl: 'dat je begint',
  listeningTitleEn: 'Listen before the first note',
  listeningSummaryEn: 'A moment of listening can make a new melody feel less daunting.',
  listeningBodyTemplateEn:
    'Before you begin, notice {accent}. Try {strong} and let yourself {italic}.',
  listeningStrongEn: 'one small phrase',
  listeningItalicEn: 'take your time',
  listeningAccentEn: 'the shape of the melody',
  listeningTitleNl: 'Luister voordat de eerste noot klinkt',
  listeningSummaryNl: 'Even luisteren kan een nieuwe melodie minder overweldigend maken.',
  listeningBodyTemplateNl:
    'Luister eerst naar {accent}. Probeer {strong} en gun jezelf de tijd om {italic}.',
  listeningStrongNl: 'noot voor noot',
  listeningItalicNl: 'rustig te spelen',
  listeningAccentNl: 'de melodie',
  listeningBodyNl:
    'Luister eerst naar de melodie. Probeer noot voor noot en gun jezelf de tijd om rustig te spelen.',
  notFoundTitleEn: 'Article not found',
  backToBlogEn: 'Back to blog',
} as const
const TEST_POSTS = vi.hoisted(() => [
  {
    slug: 'small-practice',
    titleKey: 'blog.posts.practiceTest.title',
    summaryKey: 'blog.posts.practiceTest.summary',
    paragraphs: [
      {
        key: 'blog.posts.practiceTest.body',
        strongKey: 'blog.posts.practiceTest.strong',
        italicKey: 'blog.posts.practiceTest.italic',
        accentKey: 'blog.posts.practiceTest.accent',
      },
    ],
  },
  {
    slug: 'listening-first',
    titleKey: 'blog.posts.listeningTest.title',
    summaryKey: 'blog.posts.listeningTest.summary',
    paragraphs: [
      {
        key: 'blog.posts.listeningTest.body',
        strongKey: 'blog.posts.listeningTest.strong',
        italicKey: 'blog.posts.listeningTest.italic',
        accentKey: 'blog.posts.listeningTest.accent',
      },
    ],
  },
])
vi.mock('../data/blogPosts', () => ({ BLOG_POSTS: TEST_POSTS }))
const TEST_MESSAGES = {
  en: {
    ...en,
    blog: {
      ...en.blog,
      posts: {
        practiceTest: {
          title: TEST_COPY.practiceTitleEn,
          summary: TEST_COPY.practiceSummaryEn,
          body: TEST_COPY.practiceBodyTemplateEn,
          strong: TEST_COPY.practiceStrongEn,
          italic: TEST_COPY.practiceItalicEn,
          accent: TEST_COPY.practiceAccentEn,
        },
        listeningTest: {
          title: TEST_COPY.listeningTitleEn,
          summary: TEST_COPY.listeningSummaryEn,
          body: TEST_COPY.listeningBodyTemplateEn,
          strong: TEST_COPY.listeningStrongEn,
          italic: TEST_COPY.listeningItalicEn,
          accent: TEST_COPY.listeningAccentEn,
        },
      },
    },
  },
  nl: {
    ...nl,
    blog: {
      ...nl.blog,
      posts: {
        practiceTest: {
          title: TEST_COPY.practiceTitleNl,
          summary: TEST_COPY.practiceSummaryNl,
          body: TEST_COPY.practiceBodyTemplateNl,
          strong: TEST_COPY.practiceStrongNl,
          italic: TEST_COPY.practiceItalicNl,
          accent: TEST_COPY.practiceAccentNl,
        },
        listeningTest: {
          title: TEST_COPY.listeningTitleNl,
          summary: TEST_COPY.listeningSummaryNl,
          body: TEST_COPY.listeningBodyTemplateNl,
          strong: TEST_COPY.listeningStrongNl,
          italic: TEST_COPY.listeningItalicNl,
          accent: TEST_COPY.listeningAccentNl,
        },
      },
    },
  },
}
const TEST_SELECTOR = {
  pageTitle: '.blog-page__header h1',
  articleLinks: '.blog-post-card__link',
  articleTitle: '#blog-article-title',
  articleBody: '.blog-article__body p',
  strongText: '.blog-article__body strong',
  italicText: '.blog-article__body em',
  accentText: '.blog-article__body .blog-copy__accent',
  backLink: '.blog-page__back-link',
  notFoundTitle: '#blog-not-found-title',
} as const
const TEST_PATH = {
  blog: '/blog',
  article: '/blog/small-practice',
  dutchArticle: '/blog/listening-first',
  unknownArticle: '/blog/not-a-published-article',
} as const
const TEST_VALUE = {
  localeEn: 'en',
  localeNl: 'nl',
  postCount: 2,
  firstItemIndex: 0,
} as const
type TestLocale = typeof TEST_VALUE.localeEn | typeof TEST_VALUE.localeNl

async function mountBlogPage(path: string, locale: TestLocale = TEST_VALUE.localeEn) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: APP_ROUTES,
  })
  await router.push(path)
  await router.isReady()

  const i18n = createI18n({
    legacy: false,
    locale,
    messages: TEST_MESSAGES,
  })

  return mount(BlogView, {
    global: {
      plugins: [router, i18n],
    },
  })
}

describe('Blog pages', () => {
  it('opens a post by slug and returns to the blog index', async () => {
    const wrapper = await mountBlogPage(TEST_PATH.blog)

    expect(wrapper.find(TEST_SELECTOR.pageTitle).text()).toBe(TEST_COPY.blogTitle)
    const articleLinks = wrapper.findAll(TEST_SELECTOR.articleLinks)
    expect(articleLinks).toHaveLength(TEST_VALUE.postCount)

    await articleLinks[TEST_VALUE.firstItemIndex].trigger('click')
    await flushPromises()
    expect(wrapper.find(TEST_SELECTOR.articleTitle).text()).toBe(TEST_COPY.practiceTitleEn)
    expect(wrapper.find(TEST_SELECTOR.articleBody).text()).toBe(TEST_COPY.practiceBodyEn)
    expect(wrapper.find(TEST_SELECTOR.strongText).text()).toBe(TEST_COPY.practiceStrongEn)
    expect(wrapper.find(TEST_SELECTOR.italicText).text()).toBe(TEST_COPY.practiceItalicEn)
    expect(wrapper.find(TEST_SELECTOR.accentText).text()).toBe(TEST_COPY.practiceAccentEn)

    expect(wrapper.find(TEST_SELECTOR.backLink).text()).toBe(TEST_COPY.backToBlogEn)
    await wrapper.find(TEST_SELECTOR.backLink).trigger('click')
    await flushPromises()
    expect(wrapper.find(TEST_SELECTOR.pageTitle).text()).toBe(TEST_COPY.blogTitle)
    wrapper.unmount()
  })

  it('shows a not-found message for an unknown post slug', async () => {
    const wrapper = await mountBlogPage(TEST_PATH.unknownArticle)

    expect(wrapper.find(TEST_SELECTOR.notFoundTitle).text()).toBe(TEST_COPY.notFoundTitleEn)
    expect(wrapper.find(TEST_SELECTOR.backLink).exists()).toBe(true)
    expect(wrapper.find(TEST_SELECTOR.backLink).text()).toBe(TEST_COPY.backToBlogEn)
    wrapper.unmount()
  })

  it('shows localized article content in Dutch', async () => {
    const wrapper = await mountBlogPage(TEST_PATH.dutchArticle, TEST_VALUE.localeNl)

    expect(wrapper.find(TEST_SELECTOR.articleTitle).text()).toBe(TEST_COPY.listeningTitleNl)
    expect(wrapper.find(TEST_SELECTOR.articleBody).text()).toBe(TEST_COPY.listeningBodyNl)
    wrapper.unmount()
  })
})
