<script setup lang="ts">
import { computed } from 'vue'
import { I18nT, useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'
import { BLOG_POSTS } from '../data/blogPosts'
import { APP_ROUTE_NAMES, APP_ROUTE_PATHS } from '../router/routeConstants'

const route = useRoute()
const { t } = useI18n()

const isArticleRoute = computed(() => route.name === APP_ROUTE_NAMES.blogArticle)
const article = computed(() => {
  const slug = route.params.slug

  return typeof slug === 'string' ? BLOG_POSTS.find((post) => post.slug === slug) : undefined
})
</script>

<template>
  <main class="blog-page">
    <section v-if="!isArticleRoute" aria-labelledby="blog-title">
      <header class="blog-page__header">
        <h1 id="blog-title">{{ t('blog.title') }}</h1>
      </header>

      <p v-if="BLOG_POSTS.length === 0" class="blog-empty">
        {{ t('blog.emptyState') }}
      </p>

      <ul v-else class="blog-post-list">
        <li v-for="post in BLOG_POSTS" :key="post.slug" class="blog-post-card">
          <article>
            <h2>{{ t(post.titleKey) }}</h2>
            <p class="blog-post-card__summary">{{ t(post.summaryKey) }}</p>
            <RouterLink
              class="blog-post-card__link"
              :to="{ name: APP_ROUTE_NAMES.blogArticle, params: { slug: post.slug } }"
            >
              {{ t('blog.readArticle') }}
            </RouterLink>
          </article>
        </li>
      </ul>
    </section>

    <article v-else-if="article" class="blog-article" aria-labelledby="blog-article-title">
      <RouterLink class="blog-page__back-link" :to="APP_ROUTE_PATHS.blog">
        {{ t('blog.backToBlog') }}
      </RouterLink>
      <h1 id="blog-article-title">{{ t(article.titleKey) }}</h1>
      <div class="blog-article__body">
        <I18nT
          v-for="paragraph in article.paragraphs"
          :key="paragraph.key"
          :keypath="paragraph.key"
          scope="global"
          tag="p"
        >
          <template #strong>
            <strong v-if="paragraph.strongKey" class="blog-copy__strong">
              {{ t(paragraph.strongKey) }}
            </strong>
          </template>
          <template #italic>
            <em v-if="paragraph.italicKey" class="blog-copy__italic">
              {{ t(paragraph.italicKey) }}
            </em>
          </template>
          <template #accent>
            <span v-if="paragraph.accentKey" class="blog-copy__accent">
              {{ t(paragraph.accentKey) }}
            </span>
          </template>
        </I18nT>
      </div>
    </article>

    <section v-else class="blog-not-found" aria-labelledby="blog-not-found-title">
      <h1 id="blog-not-found-title">{{ t('blog.articleNotFound') }}</h1>
      <p>{{ t('blog.articleNotFoundDescription') }}</p>
      <RouterLink class="blog-page__back-link" :to="APP_ROUTE_PATHS.blog">
        {{ t('blog.backToBlog') }}
      </RouterLink>
    </section>
  </main>
</template>