import { VPCarbon } from 'vitepress-carbon'
import './custom.css'
import mediumZoom from 'medium-zoom'
import { onMounted, watch, nextTick } from 'vue'
import { useRoute } from 'vitepress'

export default {
  extends: VPCarbon,
  setup() {
    const route = useRoute()
    let zoom 

    const initZoom = () => {
      if (zoom) {
        zoom.detach()
      }
      // 👇 核心：选择所有文档内的图片，但排除带 no-zoom 类的图片
      zoom = mediumZoom('.vp-doc img:not(.no-zoom)', {
        background: 'rgba(0, 0, 0, 0.85)', 
        margin: 60
      })
    }

    onMounted(() => {
      nextTick(() => {
        initZoom()
      })
    })

    watch(
      () => route.path,
      () => nextTick(() => initZoom())
    )
  }
}