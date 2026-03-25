import tabdockImage from '../assets/tabdock.svg';
import subShieldImage from '../assets/sub-shield.svg';
import customSolutionsImage from '../assets/custom-solutions.svg';

// 商品資料集中管理，避免散落各頁硬編碼。
export const products = [
  {
    id: 'tabdock',
    name: 'TabDock',
    nameZh: '分頁管理工具',
    typeLabel: 'Chrome Extension',
    shortDescription:
      '協助使用者整理、分類與重啟工作分頁，讓多分頁操作保持清晰有序。',
    summary:
      'TabDock 將大量分頁收斂成可管理的工作群組，快速保存、分類與回復，讓你把注意力留在真正重要的事情上。',
    features: [
      '一鍵保存與重啟整個工作分頁組',
      '以專案、情境分類分頁',
      '降低瀏覽器資源消耗與視覺負擔',
    ],
    useCases: [
      '需要同時處理多個專案的產品與設計角色',
      '大量研究與資料收集的工作者',
      '習慣以瀏覽器作為工作平台的團隊',
    ],
    links: {
      primary: 'https://www.tabdock.app/',
      secondary:
        'https://chromewebstore.google.com/detail/tabdock/pehlpehimcfhglbhnnegaeadmcbbekfa',
    },
    cta: {
      primaryLabel: '前往官網',
      secondaryLabel: 'Chrome 商店下載',
    },
    status: 'active',
    image: tabdockImage,
    route: '/products/tabdock',
  },
  {
    id: 'sub-shield',
    name: '訂閱陷阱管理員',
    nameZh: '訂閱管理系統',
    typeLabel: 'LINE 官方帳號 + LIFF + AI',
    shortDescription:
      '整合提醒與辨識機制，協助使用者掌握訂閱狀態與續扣風險。',
    summary:
      '訂閱陷阱管理員以 LINE 為入口，把零散的訂閱資訊集中管理，透過 AI 辨識潛在續扣，讓每一筆付款都在可控範圍。',
    features: [
      '訂閱資訊集中化整理與提醒',
      'AI 協助辨識續扣與風險提示',
      '跨裝置即時通知，避免漏掉關鍵付款日',
    ],
    useCases: [
      '同時訂閱多項 SaaS 或串流服務的使用者',
      '需要掌握家庭或團隊訂閱支出的管理者',
      '想避免忘記扣款的個人用戶',
    ],
    links: {
      primary: 'https://sub-shield-vue.vercel.app/',
    },
    cta: {
      primaryLabel: '前往產品頁',
    },
    status: 'active',
    image: subShieldImage,
    route: '/products/sub-shield',
  },
  {
    id: 'custom-solutions',
    name: '客製化系統開發',
    nameZh: 'AI / LINE / Web 整合',
    typeLabel: '客製化服務',
    shortDescription:
      '為品牌與團隊打造專屬的數位工具、系統串接與自動化流程。',
    summary:
      '我們提供以需求為核心的系統規劃與整合，協助企業建立 AI、LINE 與 Web 的可落地工作流程。',
    features: [
      '需求訪談與流程盤點',
      'LINE、LIFF、AI 與 Web 系統串接',
      '後續擴充與維運規劃',
    ],
    useCases: [
      '需要專屬工作流程與系統整合的中小型團隊',
      '希望用 AI 提升客服或內部流程效率的品牌',
      '對自動化有明確目標的產品負責人',
    ],
    links: {
      primary: null,
    },
    cta: {
      primaryLabel: '洽詢中',
    },
    status: 'coming-soon',
    image: customSolutionsImage,
    route: '/products/custom-solutions',
  },
];

export const getProductById = (id) => products.find((product) => product.id === id);
