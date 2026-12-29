<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import { giscusConfig } from './giscus'

const { isDark, frontmatter } = useData()
const route = useRoute()
const container = ref<HTMLElement | null>(null)

const isConfigured = Boolean(
  giscusConfig.repo && giscusConfig.repoId && giscusConfig.categoryId,
)

function getTheme() {
  return isDark.value ? 'dark_dimmed' : 'light'
}

function mountGiscus() {
  if (!isConfigured || !container.value || frontmatter.value.layout === 'home') return
  container.value.innerHTML = ''
  const script = document.createElement('script')
  script.src = 'https://giscus.app/client.js'
  script.async = true
  script.crossOrigin = 'anonymous'
  script.setAttribute('data-repo', giscusConfig.repo)
  script.setAttribute('data-repo-id', giscusConfig.repoId)
  script.setAttribute('data-category', giscusConfig.category)
  script.setAttribute('data-category-id', giscusConfig.categoryId)
  script.setAttribute('data-mapping', giscusConfig.mapping)
  script.setAttribute('data-strict', giscusConfig.strict)
  script.setAttribute('data-reactions-enabled', giscusConfig.reactionsEnabled)
  script.setAttribute('data-emit-metadata', giscusConfig.emitMetadata)
  script.setAttribute('data-input-position', giscusConfig.inputPosition)
  script.setAttribute('data-theme', getTheme())
  script.setAttribute('data-lang', giscusConfig.lang)
  script.setAttribute('data-loading', 'lazy')
  container.value.appendChild(script)
}

function syncTheme() {
  const iframe = container.value?.querySelector<HTMLIFrameElement>('iframe.giscus-frame')
  if (!iframe?.contentWindow) return
  iframe.contentWindow.postMessage(
    { giscus: { setConfig: { theme: getTheme() } } },
    'https://giscus.app',
  )
}

onMounted(mountGiscus)

watch(() => route.path, async () => {
  await nextTick()
  setTimeout(mountGiscus, 60)
})

watch(isDark, () => {
  syncTheme()
})
</script>

<template>
  <div v-if="isConfigured && frontmatter.layout !== 'home'" class="giscus-wrapper">
    <div ref="container" class="giscus" />
  </div>
</template>

<style scoped>
.giscus-wrapper {
  margin-top: 2.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--vp-c-divider);
}
</style>
