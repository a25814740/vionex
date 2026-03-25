<template>
  <PolicyLayout
    title="退換貨須知"
    subtitle="本公司主要提供數位商品與客製化服務，退換貨規則如下說明。"
    eyebrow="Returns"
  >
    <div>
      <h2>一、數位商品</h2>
      <p>
        數位商品一經交付、下載、開通或啟用，即視為已履行提供義務，
        除商品本身存在重大瑕疵或法令另有規定外，原則上不受理退換。
      </p>
    </div>
    <div>
      <h2>二、訂閱服務</h2>
      <p>
        訂閱服務屬持續性數位服務，啟用後即開始提供服務內容，
        若無重大故障或錯誤交付，原則上不適用退換貨機制。
      </p>
    </div>
    <div>
      <h2>三、客製化服務</h2>
      <p>
        客製化系統開發、流程整合與顧問規劃屬依需求提供之服務，
        於需求確認並開始執行後，即不適用一般退換貨規則。
      </p>
    </div>
    <div>
      <h2>四、例外處理</h2>
      <p>
        若因本公司作業疏失導致交付內容與訂購項目不符，
        請於合理期間內與我們聯繫，我們將協助更正或提供替代方案。
      </p>
    </div>
  </PolicyLayout>
</template>

<script setup>
import PolicyLayout from '../components/PolicyLayout.vue';
// 退換貨須知明確區分數位與客製化服務。
</script>
