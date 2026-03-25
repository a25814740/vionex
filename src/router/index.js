import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../pages/Home.vue';
import AboutView from '../pages/About.vue';
import ProductsView from '../pages/Products.vue';
import TabDockView from '../pages/ProductTabdock.vue';
import SubShieldView from '../pages/ProductSubShield.vue';
import CustomSolutionsView from '../pages/ProductCustomSolutions.vue';
import PrivacyView from '../pages/Privacy.vue';
import RefundPolicyView from '../pages/RefundPolicy.vue';
import ReturnsView from '../pages/Returns.vue';
import TermsView from '../pages/Terms.vue';
import NotFoundView from '../pages/NotFound.vue';

const baseTitle = 'Vionex 維昂科技';

// 路由與頁面 meta 統一管理。
const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: `${baseTitle} | 安靜而穩定的數位產品品牌`,
      description:
        'Vionex 維昂科技專注於數位工具、AI 系統與自動化服務，打造簡潔、穩定、有質感的科技產品。',
    },
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView,
    meta: {
      title: `${baseTitle} | 品牌介紹`,
      description:
        '了解 Vionex 維昂科技的品牌理念、產品方向與未來規劃。',
    },
  },
  {
    path: '/products',
    name: 'products',
    component: ProductsView,
    meta: {
      title: `${baseTitle} | 商品總覽`,
      description:
        '探索 Vionex 維昂科技的數位產品與服務，包含分頁管理工具、訂閱管理與客製化系統。',
    },
  },
  {
    path: '/products/tabdock',
    name: 'product-tabdock',
    component: TabDockView,
    meta: {
      title: `${baseTitle} | TabDock`,
      description: 'TabDock 是一款專注於多分頁效率的 Chrome Extension。',
    },
  },
  {
    path: '/products/sub-shield',
    name: 'product-sub-shield',
    component: SubShieldView,
    meta: {
      title: `${baseTitle} | 訂閱陷阱管理員`,
      description: '透過 LINE + AI，集中管理訂閱資訊並掌握續扣風險。',
    },
  },
  {
    path: '/products/custom-solutions',
    name: 'product-custom-solutions',
    component: CustomSolutionsView,
    meta: {
      title: `${baseTitle} | 客製化系統開發`,
      description: '提供 AI、LINE、Web 與自動化整合的客製化系統服務。',
    },
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: PrivacyView,
    meta: {
      title: `${baseTitle} | 隱私權政策`,
      description: '了解 Vionex 維昂科技的個人資料與隱私保護政策。',
    },
  },
  {
    path: '/refund-policy',
    name: 'refund-policy',
    component: RefundPolicyView,
    meta: {
      title: `${baseTitle} | 數位商品退費規定`,
      description: '數位商品與訂閱服務之退費條件與申請方式。',
    },
  },
  {
    path: '/returns',
    name: 'returns',
    component: ReturnsView,
    meta: {
      title: `${baseTitle} | 退換貨須知`,
      description: '數位商品與客製化服務之退換貨說明。',
    },
  },
  {
    path: '/terms',
    name: 'terms',
    component: TermsView,
    meta: {
      title: `${baseTitle} | 使用政策`,
      description: '網站使用規範、智慧財產與服務調整等條款。',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
    meta: {
      title: `${baseTitle} | 找不到頁面`,
      description: '此頁面不存在或已移除。',
    },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

router.afterEach((to) => {
  const title = to.meta?.title || baseTitle;
  const description = to.meta?.description || '';
  document.title = title;

  const descriptionTag = document.querySelector('meta[name="description"]');
  if (descriptionTag) {
    descriptionTag.setAttribute('content', description);
  }
});

export default router;
