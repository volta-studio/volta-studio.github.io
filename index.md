---
layout: home

hero:
  name: "VOLTA"
  text: "欢迎回来"
  tagline: 为您提供稳定、清晰的技术支持
  image:
    src: /page-photo.png
    alt: VOLTA Logo
  actions:
    - theme: brand
      text: 获取资讯
      link: '#products'
    - theme: alt
      text: 在 BiliBili 查看
      link: https://space.bilibili.com/1520898137
---

<script setup>
import { ref } from 'vue'

const showModal = ref(false)
const currentProduct = ref({})

const products = {
  voltaos: {
    title: 'VoltaOS NEXT',
    desc: '下一代Scratch高效操作系统，为您带来极致流畅的桌面体验。',
    logoLight: '/voltaos-light.svg',
    logoDark: '/voltaos-dark.svg',
    link: '/voltaos/'
  },
  voltashell: {
    title: 'VoltaShell',
    desc: '强大的云端终端与命令行工具。',
    logoLight: '/voltashell-light.svg',
    logoDark: '/voltashell-dark.svg',
    link: '/voltashell/'
  }
}

const openModal = (key) => {
  currentProduct.value = products[key]
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}
</script>

<div class="news-section">
  <h2 class="section-title">最新动态</h2>
  <div class="news-list">
    <a href="#" class="news-item">
      <span class="news-date">2026-11-22</span>
      <span class="news-title">VoltaOS NEXT 7.0 BETA正式发布，新增启动项等。</span>
    </a>
    <a href="#" class="news-item">
      <span class="news-date">2026-11-01</span>
      <span class="news-title">VoltaShell Alpha v1.0.14 更新，支持更丰富的主机连接指令。</span>
    </a>
    <a href="#" class="news-item">
      <span class="news-date">2026-7-22</span>
      <span class="news-title">云上冰川 正式版 5.0 更新，新增通知页面以及用户反馈功能。</span>
    </a>
  </div>
</div>

<div id="products" class="custom-products-section">
  <h2 class="section-title">探索我们的产品</h2>
  <p class="section-subtitle">请选择您想要了解的产品，查看对应的详细文档。</p>

  <div class="product-grid">
    <div @click="openModal('voltaos')" class="product-card clickable-card">
      <div class="card-icon">
        <img src="/voltaos-light.svg" class="icon-light no-zoom" alt="VoltaOS" />
        <img src="/voltaos-dark.svg" class="icon-dark no-zoom" alt="VoltaOS" />
      </div>
      <h3>VoltaOS NEXT</h3>
      <p>下一代Scratch高效操作系统，为您带来极致流畅的桌面体验。</p>
      <a href="/voltaos/" class="read-more" @click.stop>查看文档 →</a>
    </div>
    <div @click="openModal('voltashell')" class="product-card clickable-card">
      <div class="card-icon">
        <img src="/voltashell-light.svg" class="icon-light no-zoom" alt="VoltaShell" />
        <img src="/voltashell-dark.svg" class="icon-dark no-zoom" alt="VoltaShell" />
      </div>
      <h3>VoltaShell</h3>
      <p>强大的云端终端与命令行工具。</p>
      <a href="/voltashell/" class="read-more" @click.stop>查看文档 →</a>
    </div>
  </div>
</div>
<Teleport to="body">
  <Transition name="modal-fade">
    <div v-if="showModal" class="modal-mask" @click.self="closeModal">
      <div class="modal-wrapper">
        <button class="modal-close" @click="closeModal">×</button>
        <div class="modal-left">
          <img :src="currentProduct.logoLight" class="modal-logo icon-light no-zoom" alt="Logo" />
          <img :src="currentProduct.logoDark" class="modal-logo icon-dark no-zoom" alt="Logo" />
        </div>
        <div class="modal-right">
          <h3 class="modal-title">{{ currentProduct.title }}</h3>
          <hr class="modal-divider" />
          <p class="modal-desc">{{ currentProduct.desc }}</p>
          <div class="modal-actions">
            <a :href="currentProduct.link" class="btn-primary">查看文档</a>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</Teleport>