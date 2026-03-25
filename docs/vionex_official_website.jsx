export default function VionexWebsite() {
  const products = [
    {
      name: "TabDock",
      subtitle: "分頁管理工具",
      description:
        "協助使用者整理、分類與快速重啟瀏覽工作環境，提升多分頁工作效率。",
    },
    {
      name: "訂閱陷阱管理員",
      subtitle: "LINE 官方帳號 + LIFF + AI 系統",
      description:
        "協助使用者管理訂閱資訊、辨識續扣風險、整理關鍵提醒，降低不必要支出。",
    },
    {
      name: "客製化系統開發",
      subtitle: "AI / LINE / Web / 自動化整合",
      description:
        "提供企業與個人品牌所需的數位工具、流程自動化與 AI 系統建置服務。",
    },
  ];

  const navItems = [
    { label: "商品", href: "#products" },
    { label: "隱私權", href: "#privacy" },
    { label: "退費規定", href: "#refund" },
    { label: "退換貨須知", href: "#returns" },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f] antialiased selection:bg-black selection:text-white">
      <style>{`
        html { scroll-behavior: smooth; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes softFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .fade-up {
          animation: fadeUp 0.9s ease forwards;
        }
        .soft-float {
          animation: softFloat 5s ease-in-out infinite;
        }
      `}</style>

      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#top" className="text-lg font-semibold tracking-tight text-[#111]">
            Vionex <span className="text-black/60">維昂科技</span>
          </a>
          <nav className="hidden gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-black/70 transition hover:text-black"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
            <div className="fade-up">
              <p className="mb-4 text-sm font-medium tracking-[0.2em] text-black/45 uppercase">
                Vionex Official
              </p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight md:text-6xl lg:text-7xl">
                用更簡潔的方式，
                <br />
                打造更聰明的數位工具。
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-black/65">
                Vionex 維昂科技專注於分頁管理、LINE 系統、AI 工具與數位自動化，
                以簡約、穩定、實用的設計思維，持續開發能真正提升效率的產品。
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#products"
                  className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:scale-[1.02] hover:bg-[#111]"
                >
                  了解商品
                </a>
                <a
                  href="#privacy"
                  className="rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-medium text-black transition hover:border-black/20 hover:bg-black/[0.02]"
                >
                  查看使用政策
                </a>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="soft-float relative h-[320px] w-full max-w-[520px] rounded-[36px] border border-white/80 bg-gradient-to-br from-white to-[#e9eaee] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.12)]">
                <div className="h-full w-full rounded-[28px] border border-black/5 bg-[#fbfbfc] p-6 shadow-inner">
                  <div className="mb-5 flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-black/15" />
                    <div className="h-3 w-3 rounded-full bg-black/10" />
                    <div className="h-3 w-3 rounded-full bg-black/5" />
                  </div>
                  <div className="grid gap-4">
                    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                      <div className="text-xs tracking-[0.2em] text-black/40 uppercase">Product</div>
                      <div className="mt-2 text-2xl font-semibold">TabDock</div>
                      <div className="mt-2 text-sm leading-6 text-black/60">
                        重新整理你的分頁工作流。
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                        <div className="text-xs tracking-[0.2em] text-black/40 uppercase">System</div>
                        <div className="mt-2 text-lg font-semibold">LIFF + AI</div>
                        <div className="mt-2 text-sm text-black/60">智慧化互動體驗</div>
                      </div>
                      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                        <div className="text-xs tracking-[0.2em] text-black/40 uppercase">Design</div>
                        <div className="mt-2 text-lg font-semibold">Simple UI</div>
                        <div className="mt-2 text-sm text-black/60">清楚、穩定、專注</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.2em] text-black/45 uppercase">Products</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">商品與服務</h2>
            <p className="mt-5 text-lg leading-8 text-black/65">
              我們開發兼具科技感與實用性的數位商品，讓個人與企業能以更簡潔的方式完成更多事。
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.name}
                className="group rounded-[28px] border border-black/6 bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)]"
              >
                <div className="text-sm tracking-[0.18em] text-black/40 uppercase">{product.subtitle}</div>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight">{product.name}</h3>
                <p className="mt-4 text-base leading-7 text-black/65">{product.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="privacy" className="border-y border-black/6 bg-white">
          <div className="mx-auto max-w-5xl px-6 py-24 lg:px-10">
            <p className="text-sm font-medium tracking-[0.2em] text-black/45 uppercase">Privacy Policy</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">隱私權政策</h2>
            <div className="mt-10 space-y-8 text-[15px] leading-8 text-black/70">
              <p>
                Vionex 維昂科技（以下簡稱「本公司」）重視您的個人資料保護。當您使用本公司網站、數位商品、LINE 官方帳號、LIFF 服務或其他相關系統時，
                我們可能依服務需要蒐集必要資訊，並依本政策處理與保護您的資料。
              </p>
              <div>
                <h3 className="text-xl font-semibold text-black">一、蒐集之資料類型</h3>
                <p className="mt-3">
                  可能包含姓名、電子郵件、聯絡方式、付款資訊、登入資訊、裝置資訊、瀏覽紀錄、使用紀錄，以及您主動提供之內容。
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-black">二、資料使用目的</h3>
                <p className="mt-3">
                  用於帳號建立、身份驗證、客戶服務、付款處理、商品交付、功能優化、系統維護、安全偵測、通知聯繫與法令遵循。
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-black">三、資料保存與保護</h3>
                <p className="mt-3">
                  本公司將以合理之技術與管理措施保護資料安全，避免未經授權之存取、洩漏、竄改或毀損。資料保存期間將依服務目的、合約關係及法令要求定之。
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-black">四、第三方服務</h3>
                <p className="mt-3">
                  本公司部分服務可能整合第三方平台、金流服務或分析工具。該等第三方可能依其政策處理必要資料，建議您一併參閱其隱私條款。
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-black">五、使用者權利</h3>
                <p className="mt-3">
                  您得依法請求查詢、閱覽、製給複本、補充、更正、停止蒐集處理利用或刪除個人資料；惟若依法或因契約履行需要，本公司得保留必要資料。
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-black">六、政策更新</h3>
                <p className="mt-3">
                  本公司得因法令、服務或營運需求調整本政策，更新後將公告於本網站。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="refund" className="mx-auto max-w-5xl px-6 py-24 lg:px-10">
          <p className="text-sm font-medium tracking-[0.2em] text-black/45 uppercase">Refund Policy</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">數位商品退費規定</h2>
          <div className="mt-10 space-y-8 text-[15px] leading-8 text-black/70">
            <p>
              本公司所提供之商品或服務，若屬數位內容、線上系統權限、訂閱制服務、客製化設定、帳號開通、數位下載檔案、雲端工具或其他一經提供即得使用之非有形商品，
              其性質上可能不適用一般實體商品之七日鑑賞期。
            </p>
            <div>
              <h3 className="text-xl font-semibold text-black">一、退費適用情形</h3>
              <p className="mt-3">
                若因本公司系統重大故障，致使商品核心功能長時間無法使用，且於合理期間內仍無法修復，使用者得聯繫客服提出退費申請。
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-black">二、不適用退費情形</h3>
              <p className="mt-3">
                包含但不限於：已完成數位內容交付、已開通帳號或權限、已開始使用訂閱服務、因個人裝置環境不符、個人主觀不滿意、操作不熟悉、未詳閱商品說明或自行中止使用等情況。
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-black">三、訂閱制服務</h3>
              <p className="mt-3">
                訂閱制商品一經啟用後，除法令另有規定或本公司另行公告者外，已支付之期間費用原則上不予按比例退還。使用者可於下期扣款日前自行取消續訂。
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-black">四、申請方式</h3>
              <p className="mt-3">
                若符合退費條件，請提供訂單資訊、付款證明、問題描述與聯絡方式，向本公司提出申請。本公司將於確認後依原付款方式或雙方同意方式辦理。
              </p>
            </div>
          </div>
        </section>

        <section id="returns" className="border-t border-black/6 bg-white">
          <div className="mx-auto max-w-5xl px-6 py-24 lg:px-10">
            <p className="text-sm font-medium tracking-[0.2em] text-black/45 uppercase">Returns & Exchanges</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">退換貨須知</h2>
            <div className="mt-10 space-y-8 text-[15px] leading-8 text-black/70">
              <p>
                本公司主要提供數位商品與系統服務，原則上無實體商品配送，因此一般實體商品之退貨、換貨流程多不適用於本公司大部分商品。
              </p>
              <div>
                <h3 className="text-xl font-semibold text-black">一、數位商品</h3>
                <p className="mt-3">
                  數位商品一經交付、下載、開通或啟用，即視為已履行提供義務，除商品本身存在重大瑕疵或法令另有規定外，原則上不受理退換。
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-black">二、客製化服務</h3>
                <p className="mt-3">
                  客製化系統建置、串接服務、顧問規劃、頁面設計或其他依使用者需求製作之服務，於開始執行後，恕不適用退換貨機制。
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-black">三、例外處理</h3>
                <p className="mt-3">
                  若商品內容明顯與訂購內容不符、交付錯誤，或因本公司作業疏失造成權益受損，請於發現後儘速聯繫，本公司將協助更正、補發或提供適當處理方案。
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-black">四、聯絡方式</h3>
                <p className="mt-3">
                  如您對本網站商品、隱私條款、退費或退換貨政策有任何疑問，請透過本公司官方聯絡方式與我們聯繫。
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/6 bg-[#f5f5f7]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 text-sm text-black/50 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div>© {new Date().getFullYear()} Vionex 維昂科技. All rights reserved.</div>
          <div className="flex flex-wrap gap-5">
            <a href="#privacy" className="transition hover:text-black">隱私權政策</a>
            <a href="#refund" className="transition hover:text-black">數位商品退費規定</a>
            <a href="#returns" className="transition hover:text-black">退換貨須知</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
