import DefaultTheme from 'vitepress/theme'
import { h, onMounted, onUnmounted } from 'vue'
import GiscusComment from './GiscusComment.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-after': () => h(GiscusComment),
    })
  },
  setup() {
    let overlay: HTMLDivElement | null = null

    const closeLightbox = () => {
      if (overlay) {
        overlay.remove()
        overlay = null
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
    }

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target || target.tagName !== 'IMG' || !target.closest('.vp-doc')) return
      const img = target as HTMLImageElement
      closeLightbox()
      overlay = document.createElement('div')
      overlay.className = 'vp-img-lightbox'
      const big = document.createElement('img')
      big.src = img.src
      big.alt = img.alt
      overlay.appendChild(big)
      overlay.addEventListener('click', closeLightbox)
      document.body.appendChild(overlay)
    }

    onMounted(() => {
      document.addEventListener('click', onClick)
      document.addEventListener('keydown', onKeyDown)
    })

    onUnmounted(() => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKeyDown)
      closeLightbox()
    })
  },
}
