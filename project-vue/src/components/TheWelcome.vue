<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import WelcomeItem from './WelcomeItem.vue'
import DocumentationIcon from './icons/IconDocumentation.vue'
import ToolingIcon from './icons/IconTooling.vue'
import EcosystemIcon from './icons/IconEcosystem.vue'
import CommunityIcon from './icons/IconCommunity.vue'
import SupportIcon from './icons/IconSupport.vue'

const { t } = useI18n()

const openReadmeInEditor = () => fetch('/__open-in-editor?file=README.md')
</script>

<template>
  <WelcomeItem>
    <template #icon>
      <DocumentationIcon />
    </template>
    <template #heading>{{ t('welcome.documentation.heading') }}</template>

    <i18n-t keypath="welcome.documentation.body" tag="span">
      <template #officialDocs>
        <a href="https://vuejs.org/" target="_blank" rel="noopener">{{
          t('welcome.documentation.officialDocs')
        }}</a>
      </template>
    </i18n-t>
  </WelcomeItem>

  <WelcomeItem>
    <template #icon>
      <ToolingIcon />
    </template>
    <template #heading>{{ t('welcome.tooling.heading') }}</template>

    <i18n-t keypath="welcome.tooling.body1" tag="span">
      <template #vite>
        <a href="https://vite.dev/guide/features.html" target="_blank" rel="noopener">Vite</a>
      </template>
      <template #vscode>
        <a href="https://code.visualstudio.com/" target="_blank" rel="noopener">VSCode</a>
      </template>
      <template #vueOfficial>
        <a href="https://github.com/vuejs/language-tools" target="_blank" rel="noopener"
          >Vue - Official</a
        >
      </template>
      <template #vitest>
        <a href="https://vitest.dev/" target="_blank" rel="noopener">Vitest</a>
      </template>
      <template #cypress>
        <a href="https://www.cypress.io/" target="_blank" rel="noopener">Cypress</a>
      </template>
      <template #playwright>
        <a href="https://playwright.dev/" target="_blank" rel="noopener">Playwright</a>
      </template>
    </i18n-t>

    <br />

    <i18n-t keypath="welcome.tooling.body2" tag="span">
      <template #readme>
        <a href="javascript:void(0)" @click="openReadmeInEditor"
          ><code>{{ t('welcome.tooling.readme') }}</code></a
        >
      </template>
    </i18n-t>
  </WelcomeItem>

  <WelcomeItem>
    <template #icon>
      <EcosystemIcon />
    </template>
    <template #heading>{{ t('welcome.ecosystem.heading') }}</template>

    <i18n-t keypath="welcome.ecosystem.body" tag="span">
      <template #pinia>
        <a href="https://pinia.vuejs.org/" target="_blank" rel="noopener">Pinia</a>
      </template>
      <template #vueRouter>
        <a href="https://router.vuejs.org/" target="_blank" rel="noopener">Vue Router</a>
      </template>
      <template #vueTestUtils>
        <a href="https://test-utils.vuejs.org/" target="_blank" rel="noopener">Vue Test Utils</a>
      </template>
      <template #devtools>
        <a href="https://github.com/vuejs/devtools" target="_blank" rel="noopener">Vue Dev Tools</a>
      </template>
      <template #awesomeVue>
        <a href="https://github.com/vuejs/awesome-vue" target="_blank" rel="noopener">{{
          t('welcome.ecosystem.awesomeVue')
        }}</a>
      </template>
    </i18n-t>
  </WelcomeItem>

  <WelcomeItem>
    <template #icon>
      <CommunityIcon />
    </template>
    <template #heading>{{ t('welcome.community.heading') }}</template>

    <i18n-t keypath="welcome.community.body" tag="span">
      <template #vueLand>
        <a href="https://chat.vuejs.org" target="_blank" rel="noopener">{{
          t('welcome.community.vueLand')
        }}</a>
      </template>
      <template #stackOverflow>
        <a
          href="https://stackoverflow.com/questions/tagged/vue.js"
          target="_blank"
          rel="noopener"
          >StackOverflow</a
        >
      </template>
      <template #bluesky>
        <a href="https://bsky.app/profile/vuejs.org" target="_blank" rel="noopener">@vuejs.org</a>
      </template>
      <template #x>
        <a href="https://x.com/vuejs" target="_blank" rel="noopener">@vuejs</a>
      </template>
    </i18n-t>
  </WelcomeItem>

  <WelcomeItem>
    <template #icon>
      <SupportIcon />
    </template>
    <template #heading>{{ t('welcome.support.heading') }}</template>

    <i18n-t keypath="welcome.support.body" tag="span">
      <template #becomingSponsor>
        <a href="https://vuejs.org/sponsor/" target="_blank" rel="noopener">{{
          t('welcome.support.becomingSponsor')
        }}</a>
      </template>
    </i18n-t>
  </WelcomeItem>
</template>
