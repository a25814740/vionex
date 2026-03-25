<template>
  <div>
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy fade-up">
          <p class="eyebrow">Vionex Official</p>
          <h1 class="hero-title">
            用更安靜的設計，
            <br />
            讓數位工具更有效率。
          </h1>
          <p class="hero-desc">
            Vionex 維昂科技專注於分頁管理、訂閱提醒與自動化系統，
            以早期 Apple 的極簡設計語言打造穩定、清楚、可長期使用的產品體驗。
          </p>
          <div class="hero-actions">
            <RouterLink to="/products" class="btn btn-primary">了解更多</RouterLink>
            <RouterLink to="/about" class="btn btn-secondary">品牌介紹</RouterLink>
          </div>
        </div>
        <div class="hero-visual float-soft" aria-hidden="true">
          <div class="hero-panel">
            <div class="hero-panel-top">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div class="hero-panel-body">
              <div class="hero-card">
                <div class="hero-card-label">Product</div>
                <div class="hero-card-title">TabDock</div>
                <div class="hero-card-desc">重新整理你的分頁工作流。</div>
              </div>
              <div class="hero-card-grid">
                <div class="hero-card slim">
                  <div class="hero-card-label">System</div>
                  <div class="hero-card-title">LINE + AI</div>
                  <div class="hero-card-desc">清楚提醒、穩定追蹤</div>
                </div>
                <div class="hero-card slim">
                  <div class="hero-card-label">Design</div>
                  <div class="hero-card-title">Minimal</div>
                  <div class="hero-card-desc">簡約而不冷淡</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <p class="eyebrow">Positioning</p>
        <h2 class="section-title">品牌定位</h2>
        <p class="section-subtitle">
          我們相信真正好用的科技產品應該低調、穩定、可長期信任。Vionex 以最少的視覺噪音，
          把功能與體驗拉回到專注與效率。
        </p>
        <div class="position-grid">
          <div class="card position-card">
            <h3>極簡但實用</h3>
            <p>清晰的資訊層級與留白，讓介面專注於真正重要的操作。</p>
          </div>
          <div class="card position-card">
            <h3>穩定且可延伸</h3>
            <p>產品架構與設計語言一致，確保未來功能擴充仍維持同樣節奏。</p>
          </div>
          <div class="card position-card">
            <h3>科技感但不喧嘩</h3>
            <p>透過細緻的陰影與動態，呈現高級且克制的產品質感。</p>
          </div>
        </div>
      </div>
    </section>

    <section id="featured" class="section section-soft">
      <div class="container">
        <p class="eyebrow">Products</p>
        <h2 class="section-title">商品精選</h2>
        <p class="section-subtitle">
          以一致的設計語言串起不同產品，維持同樣的使用節奏與品牌感。
        </p>
        <div class="product-grid">
          <ProductCard v-for="product in products" :key="product.id" :product="product" />
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container intro-grid">
        <div>
          <p class="eyebrow">Why Vionex</p>
          <h2 class="section-title">我們關注真正會影響工作效率的問題</h2>
        </div>
        <div class="intro-copy">
          <p>
            分頁失控、訂閱不透明、工具太分散，這些都是日常中最容易被忽略的摩擦點。
            Vionex 希望把這些問題變成可被管理的流程，讓科技回到「減少負擔」的角色。
          </p>
          <p>
            我們只打造能長期陪伴的產品：不過度裝飾，卻在細節上足夠精緻。
          </p>
        </div>
      </div>
    </section>

    <section class="section section-cta">
      <div class="container cta-card">
        <div>
          <p class="eyebrow">Next Step</p>
          <h2>準備好讓數位工具變得更清楚了嗎？</h2>
          <p>
            從 TabDock、訂閱陷阱管理員到客製化系統，
            我們提供一系列可延伸的解決方案。
          </p>
        </div>
        <div class="cta-actions">
          <RouterLink to="/products" class="btn btn-primary">查看商品</RouterLink>
          <RouterLink to="/about" class="btn btn-secondary">了解品牌</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import { products } from '../data/products.js';
import ProductCard from '../components/ProductCard.vue';
// 首頁僅呈現摘要內容，法務內容獨立於各政策頁。
</script>

<style scoped>
.hero {
  background: linear-gradient(160deg, #ffffff 0%, #f4f5f8 100%);
  border-bottom: 1px solid var(--line-subtle);
}

.hero-grid {
  display: grid;
  gap: 48px;
  align-items: center;
  padding: 120px 0 100px;
}

.hero-title {
  font-size: clamp(2.6rem, 4vw, 3.8rem);
  letter-spacing: -0.02em;
  margin: 16px 0 20px;
}

.hero-desc {
  color: var(--text-muted);
  font-size: 1.05rem;
  max-width: 520px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 28px;
}

.hero-visual {
  display: flex;
  justify-content: center;
}

.hero-panel {
  background: #ffffff;
  border-radius: 32px;
  padding: 18px;
  border: 1px solid var(--line-subtle);
  box-shadow: var(--shadow-soft);
  width: min(520px, 100%);
}

.hero-panel-top {
  display: flex;
  gap: 8px;
  margin-bottom: 18px;
}

.hero-panel-top span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #e2e6ec;
}

.hero-panel-body {
  display: grid;
  gap: 16px;
}

.hero-card {
  background: #f9fafc;
  border-radius: 20px;
  padding: 20px;
  border: 1px solid #edf0f4;
}

.hero-card.slim {
  padding: 18px;
}

.hero-card-label {
  font-size: 0.68rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--text-subtle);
}

.hero-card-title {
  font-size: 1.4rem;
  margin-top: 8px;
}

.hero-card-desc {
  color: var(--text-muted);
  margin-top: 6px;
  font-size: 0.95rem;
}

.hero-card-grid {
  display: grid;
  gap: 12px;
}

.section-soft {
  background: var(--surface-alt);
  border-top: 1px solid var(--line-subtle);
  border-bottom: 1px solid var(--line-subtle);
}

.position-grid {
  margin-top: 40px;
  display: grid;
  gap: 20px;
}

.position-card {
  padding: 28px;
}

.position-card h3 {
  font-size: 1.1rem;
  margin-bottom: 10px;
}

.position-card p {
  color: var(--text-muted);
}

.product-grid {
  margin-top: 40px;
  display: grid;
  gap: 24px;
}

.intro-grid {
  display: grid;
  gap: 24px;
}

.intro-copy {
  color: var(--text-muted);
  display: grid;
  gap: 16px;
}

.section-cta {
  background: linear-gradient(140deg, #ffffff 0%, #f2f4f8 100%);
}

.cta-card {
  border-radius: 32px;
  border: 1px solid var(--line-subtle);
  padding: 48px;
  background: #ffffff;
  display: grid;
  gap: 24px;
  align-items: center;
}

.cta-card h2 {
  font-size: clamp(2rem, 3vw, 2.6rem);
  margin: 12px 0 16px;
}

.cta-card p {
  color: var(--text-muted);
}

.cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

@media (min-width: 900px) {
  .hero-grid {
    grid-template-columns: 1.1fr 0.9fr;
  }

  .hero-card-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .position-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .product-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .intro-grid {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }

  .cta-card {
    grid-template-columns: 1.4fr 0.6fr;
  }
}

@media (max-width: 720px) {
  .hero-grid {
    padding: 90px 0 80px;
  }

  .cta-card {
    padding: 32px;
  }
}
</style>
