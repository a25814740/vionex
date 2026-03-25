<template>
  <div class="about-page">
    <section class="section about-hero">
      <div class="container">
        <p class="eyebrow">About Vionex</p>
        <h1 class="section-title">不是接案工作室，而是持續打造產品的科技品牌</h1>
        <p class="section-subtitle">
          Vionex 維昂科技從 Chrome Extension、LINE 官方帳號與 AI 系統出發，
          將分散的流程整合成穩定、可擴充的數位工具。
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container about-grid">
        <div class="card about-card">
          <h2>品牌理念</h2>
          <p>
            我們相信科技應該安靜、有秩序，並能長期建立信任。
            Vionex 的每一項產品，都是為了解決真實工作中的摩擦點，
            並以克制的設計語言維持一致的使用節奏。
          </p>
        </div>
        <div class="card about-card">
          <h2>為什麼打造這些工具</h2>
          <p>
            從分頁管理、訂閱提醒到系統整合，我們看到使用者在不同平台間被迫切換，
            產生不必要的耗損。Vionex 希望把這些流程重新整理，讓工具成為真正的助力。
          </p>
        </div>
        <div class="card about-card">
          <h2>關注的問題</h2>
          <p>
            我們關注「資訊過載」、「訂閱不透明」與「流程碎片化」這三個常見問題。
            透過簡潔的介面與精準的提醒，讓使用者重新取得掌控感。
          </p>
        </div>
      </div>
    </section>

    <section class="section section-soft">
      <div class="container future-grid">
        <div>
          <p class="eyebrow">Future</p>
          <h2 class="section-title">未來產品方向</h2>
        </div>
        <div class="future-content">
          <p>
            Vionex 將持續擴展在 Chrome Extension、LINE/LIFF、AI 系統與自動化流程的產品線，
            讓更多使用者能以更簡單的方式完成複雜工作。未來也會推出跨平台管理工具，
            讓品牌與團隊擁有更一致的數位操作體驗。
          </p>
          <div class="future-tags">
            <span class="badge">Chrome Extension</span>
            <span class="badge">LINE + LIFF</span>
            <span class="badge">AI Automation</span>
            <span class="badge">Digital Tools</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container about-footer">
        <div>
          <p class="eyebrow">Brand Story</p>
          <h2 class="section-title">簡潔但有信任感的品牌敘事</h2>
        </div>
        <p class="about-story">
          我們不追求快速堆疊功能，而是將每一項工具打磨到可長期使用。
          Vionex 維昂科技把設計、系統與流程放在同一個節奏裡，
          讓使用者在日常工作中感受到穩定且一致的科技質感。
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
// 關於頁文字集中於品牌理念與未來方向。
</script>

<style scoped>
.about-hero {
  background: linear-gradient(160deg, #ffffff 0%, #f4f5f8 100%);
  border-bottom: 1px solid var(--line-subtle);
}

.about-grid {
  display: grid;
  gap: 20px;
}

.about-card {
  padding: 28px;
}

.about-card h2 {
  font-size: 1.15rem;
  margin-bottom: 12px;
}

.about-card p {
  color: var(--text-muted);
}

.section-soft {
  background: var(--surface-alt);
  border-top: 1px solid var(--line-subtle);
  border-bottom: 1px solid var(--line-subtle);
}

.future-grid {
  display: grid;
  gap: 24px;
}

.future-content {
  color: var(--text-muted);
  display: grid;
  gap: 20px;
}

.future-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.about-footer {
  display: grid;
  gap: 20px;
}

.about-story {
  color: var(--text-muted);
  max-width: 720px;
}

@media (min-width: 900px) {
  .about-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .future-grid {
    grid-template-columns: 0.9fr 1.1fr;
    align-items: center;
  }

  .about-footer {
    grid-template-columns: 0.8fr 1.2fr;
    align-items: center;
  }
}
</style>
