export const SITE = {
  brand: 'DolaWorks',
  subBrand: 'GADGET LAB',
  siteUrl: 'https://dolaworks.github.io',
  gtmId: 'GTM-WQCJ4HGH',
  githubOrgUrl: 'https://github.com/dolaworks',
  extensionsRepoUrl: 'https://github.com/dolaworks/extensions',
  languages: [
    { code: 'en', label: 'EN', htmlLang: 'en' },
    { code: 'zh', label: '中文', htmlLang: 'zh-Hans' },
    { code: 'ja', label: '日本語', htmlLang: 'ja' }
  ]
};

export const I18N = {
  en: {
    meta: {
      title: 'DolaWorks — Local-First Chrome Extensions & Micro-Tool Studio',
      description: 'Focused, local-first Chrome extensions and browser micro-tools. 1-minute setup, zero backend, 100% local privacy — including tools to unfollow non followers on X.'
    },
    nav: {
      tools: 'Gadgets',
      principles: 'Principles',
      privacy: 'Privacy',
      githubLabel: 'DolaWorks on GitHub'
    },
    hero: {
      pill: 'LOCAL-FIRST GADGET STUDIO',
      titleLine1: 'Single-purpose gadgets.',
      titleLine2: '1-min setup. 100% local.',
      subtitle: 'Focused browser utilities built for real daily friction. Install in one minute, run entirely inside your browser, with zero accounts and zero telemetry.',
      ctaPrimary: 'Open Gadget Pocket ↓',
      ctaSecondary: 'GitHub ↗',
      pocketTitle: '4D GADGET POCKET',
      pocketBadge: 'LOCAL DRY-RUN',
      pocketPullBtn: '▶ Pull Gadget / Dry-Run',
      pocketRunningBtn: 'Scanning local DOM...',
      pocketRerunBtn: '↻ Re-run Dry-Run',
      pocketIdleHint: 'Click to pull out Gadget #01 (X Mutual Cleaner) and simulate a safe local scan.',
      metricScanned: 'Scanned',
      metricProtected: 'Protected',
      metricMarked: 'To Review',
      previewYellow: 'Preview',
      previewGreen: 'Protected',
      previewRed: 'Flagged'
    },
    toolsSection: {
      title: 'Secret Gadget Shelf',
      availableSuffix: 'GADGET',
      detailsCta: 'View Details',
      releaseCta: 'Release ↓',
      placeholderBadge: '22ND CENTURY LAB',
      placeholderTitle: 'Developing next gadget from the 22nd century...',
      placeholderDesc: 'New single-purpose browser gadgets ship regularly. Zero bloat, local-first, and open for inspection.'
    },
    principlesSection: {
      title: 'Studio Principles',
      items: [
        {
          index: '01',
          tag: 'Single-Purpose',
          tone: 'blue',
          title: 'One pain point, solved cleanly',
          desc: 'No bloated dashboards or feature creep. Each gadget targets a specific workflow bottleneck.'
        },
        {
          index: '02',
          tag: '1-Min Setup',
          tone: 'gold',
          title: 'Install and use immediately',
          desc: 'Zero account registration, zero API keys, and sensible defaults right out of the box.'
        },
        {
          index: '03',
          tag: '100% Local',
          tone: 'pink',
          title: 'Your data never leaves your browser',
          desc: 'Gadget logic runs entirely in-page. The website only uses aggregate page-view analytics, with no profiles and no ads.'
        }
      ]
    },
    privacySection: {
      title: 'Privacy & Local-First Commitment',
      p1: 'DolaWorks extensions contain no analytics, tracking scripts, or remote telemetry. The website uses Google Analytics, loaded via Google Tag Manager, to count aggregate page views only; it writes analytics cookies such as _ga and is never used for advertising, profiling, or cross-site tracking.',
      p2: 'All extension rules and preferences are stored locally via chrome.storage.local. Gadgets only interact with the active browser tab when you explicitly open and trigger them.',
      p3: 'We never read, collect, or transmit your authentication cookies, session tokens, or private account credentials.'
    },
    footer: {
      tagline: 'DolaWorks — Built for focused workflows.',
      privacyLink: 'Privacy Policy',
      githubLink: 'GitHub',
      backToTop: 'Back to top'
    },
    detail: {
      breadcrumbTools: 'Gadgets',
      downloadCta: 'Download Release ZIP ↓',
      installCta: '3-Step Install ↓',
      sourceCta: 'GitHub Source ↗',
      highlightsTitle: 'Core Capabilities',
      installTitle: '3-Step Quick Install',
      copyHintLabel: 'Open in Chrome / Edge / Arc / Brave:',
      copyBtn: 'Copy URL',
      copiedBtn: 'Copied ✓',
      privacyTitle: 'Local Privacy & Safety Notice',
      faqTitle: 'Frequently Asked Questions',
      backToShelf: 'Back to Gadget Shelf'
    },
    notFound: {
      code: '404 // ANYWHERE_DOOR_MISSED',
      title: 'Oops, wrong door!',
      desc: 'The requested route does not exist or has moved. Step through a door below to return to DolaWorks.',
      homeCta: 'Back to Home'
    }
  },
  zh: {
    meta: {
      title: 'DolaWorks — 纯本地极简浏览器插件与百宝袋工作室',
      description: '专注单点痛点的免费浏览器扩展与微工具工厂：1 分钟上手、零重后端、100% 本地运行不上传数据，涵盖推特批量取关未互关等高频实用工具。'
    },
    nav: {
      tools: '道具架',
      principles: '理念',
      privacy: '隐私声明',
      githubLabel: '访问 DolaWorks GitHub'
    },
    hero: {
      pill: 'LOCAL-FIRST GADGET STUDIO',
      titleLine1: '单点痛点，一分钟上手。',
      titleLine2: '零重后端，纯本地百宝袋。',
      subtitle: '为高频日常痛点打造的极简浏览器小道具。无需注册账号、不接远程服务器、不收集任何隐私数据，打开即用。',
      ctaPrimary: '打开百宝袋 ↓',
      ctaSecondary: 'GitHub ↗',
      pocketTitle: '四次元百宝袋',
      pocketBadge: '纯本地模拟',
      pocketPullBtn: '▶ 掏出道具 / 模拟扫描',
      pocketRunningBtn: '正在本地扫描...',
      pocketRerunBtn: '↻ 再次模拟扫描',
      pocketIdleHint: '点击掏出 Gadget #01（X Mutual Cleaner），在本地模拟一次安全标记扫描。',
      metricScanned: '扫描人数',
      metricProtected: '高粉保护',
      metricMarked: '待清理标记',
      previewYellow: '黄标预览',
      previewGreen: '绿标高粉保护',
      previewRed: '红标待清理'
    },
    toolsSection: {
      title: '秘密道具陈列架',
      availableSuffix: 'GADGET',
      detailsCta: '查看详情',
      releaseCta: 'Release ↓',
      placeholderBadge: '22 世纪研发中',
      placeholderTitle: '正在从 22 世纪研发新道具…',
      placeholderDesc: '持续打磨高密度、单点刚需的浏览器微工具。坚持零后端、纯本地与可审阅原则。'
    },
    principlesSection: {
      title: '百宝袋设计原则',
      items: [
        {
          index: '01',
          tag: 'Single-Purpose',
          tone: 'blue',
          title: '单点刚需，克制不臃肿',
          desc: '拒绝大而全的功能堆砌，每款道具只把一个高频痛点打透。'
        },
        {
          index: '02',
          tag: '1-Min Setup',
          tone: 'gold',
          title: '1 分钟上手，即装即用',
          desc: '无需注册登录、无需配置复杂 API Key，开箱即有合理默认安全规则。'
        },
        {
          index: '03',
          tag: '100% Local',
          tone: 'pink',
          title: '100% 纯本地运行',
          desc: '所有道具逻辑在浏览器本地执行，不上传任何数据；官网仅统计聚合访问量，不做用户画像与广告追踪。'
        }
      ]
    },
    privacySection: {
      title: '通用隐私与本地安全声明',
      p1: 'DolaWorks 扩展不接入任何统计脚本、远程遥测或追踪 Cookie。官网通过 Google Tag Manager 加载 Google Analytics，仅用于统计聚合访问量（会写入 _ga 等分析 Cookie），不用于广告投放、用户画像或跨站追踪。',
      p2: '扩展的规则配置仅保存在您的浏览器本地（chrome.storage.local），仅在您主动打开目标网页并点击触发时于当前页面内运行。',
      p3: '我们绝不读取、收集或上传您的账号 Cookie、登录 Token 或任何个人隐私数据。'
    },
    footer: {
      tagline: 'DolaWorks — 专注单点痛点的纯本地百宝袋实验室。',
      privacyLink: '隐私声明',
      githubLink: 'GitHub',
      backToTop: '竹蜻蜓回顶'
    },
    detail: {
      breadcrumbTools: '道具架',
      downloadCta: '下载 Release ZIP ↓',
      installCta: '3 步安装指南 ↓',
      sourceCta: 'GitHub 源码 ↗',
      highlightsTitle: '核心功能亮点',
      installTitle: '3 步快速安装',
      copyHintLabel: '在 Chrome / Edge / Arc / Brave 地址栏打开：',
      copyBtn: '复制地址',
      copiedBtn: '已复制 ✓',
      privacyTitle: '本地隐私与风险提示',
      faqTitle: '常见问题（FAQ）',
      backToShelf: '穿过任意门返回道具陈列架'
    },
    notFound: {
      code: '404 // ANYWHERE_DOOR_MISSED',
      title: '哎呀，开错任意门了！',
      desc: '您访问的路径不存在或已调整，请推开下方任意一扇门返回 DolaWorks 首页。',
      homeCta: '返回首页'
    }
  },
  ja: {
    meta: {
      title: 'DolaWorks — ローカルファースト Chrome 拡張機能・ひみつ道具工房',
      description: '1分で使える単機能 Chrome 拡張機能・ブラウザ微ツール工房。バックエンド不要、アカウント不要、100%ローカル実行で X 片思い解除などの日常タスクを安全に効率化。'
    },
    nav: {
      tools: '道具棚',
      principles: '設計方針',
      privacy: 'プライバシー',
      githubLabel: 'DolaWorks GitHub'
    },
    hero: {
      pill: 'LOCAL-FIRST GADGET STUDIO',
      titleLine1: 'ひとつの課題を、1分で解決。',
      titleLine2: '100%ローカルの四次元ポケット。',
      subtitle: '日々の細かな手間を取り除くシンプルなブラウザ小道具。アカウント登録やAPIキーは不要で、すべてブラウザ内で完結します。',
      ctaPrimary: 'ポケットを開く ↓',
      ctaSecondary: 'GitHub ↗',
      pocketTitle: '四次元ガジェットポケット',
      pocketBadge: 'ローカル試算',
      pocketPullBtn: '▶ 道具を出す / スキャン試算',
      pocketRunningBtn: 'ローカルスキャン中...',
      pocketRerunBtn: '↻ もう一度試算する',
      pocketIdleHint: 'クリックして Gadget #01（X Mutual Cleaner）を取り出し、安全なローカル試算を体験できます。',
      metricScanned: 'スキャン',
      metricProtected: '高フォロワー保護',
      metricMarked: '整理候補',
      previewYellow: 'プレビュー',
      previewGreen: '保護対象',
      previewRed: '整理候補'
    },
    toolsSection: {
      title: 'ひみつ道具シェルフ',
      availableSuffix: 'GADGET',
      detailsCta: '詳細を見る',
      releaseCta: 'Release ↓',
      placeholderBadge: '22世紀ラボ',
      placeholderTitle: '22世紀から新しい道具を開発中…',
      placeholderDesc: '単機能・軽量・ローカル完結にこだわった便利な拡張機能を順次公開していきます。'
    },
    principlesSection: {
      title: '設計ポリシー',
      items: [
        {
          index: '01',
          tag: 'Single-Purpose',
          tone: 'blue',
          title: '単機能・ピンポイント解決',
          desc: '過剰な機能や複雑な設定画面を排し、特定の作業負荷だけを確実に減らします。'
        },
        {
          index: '02',
          tag: '1-Min Setup',
          tone: 'gold',
          title: '1分で導入、すぐ使える',
          desc: 'アカウント登録や外部API設定は不要。安全な初期設定ですぐに使い始められます。'
        },
        {
          index: '03',
          tag: '100% Local',
          tone: 'pink',
          title: '100% ローカル完結',
          desc: '拡張機能の処理はすべてブラウザ内で完結し、外部送信はありません。公式サイトのみ匿名のアクセス集計を行います。'
        }
      ]
    },
    privacySection: {
      title: 'プライバシーとローカル実行方針',
      p1: 'DolaWorks の拡張機能は、解析スクリプトや外部送信、トラッキング Cookie を一切使用しません。公式サイトでは Google Tag Manager 経由で Google Analytics を読み込み、ページビューの集計のみに利用します（_ga などの解析 Cookie を使用します）。広告配信やユーザープロファイリング、クロスサイト追跡には使用しません。',
      p2: '設定データはブラウザの chrome.storage.local にのみ保存され、ユーザーが対象ページを開いて操作したときだけ動作します。',
      p3: '認証 Cookie やセッション Token、アカウント情報を読み取ったり外部サーバーへ送信したりすることは決してありません。'
    },
    footer: {
      tagline: 'DolaWorks — ローカルファースト・ひみつ道具工房',
      privacyLink: 'プライバシーポリシー',
      githubLink: 'GitHub',
      backToTop: 'トップへ戻る'
    },
    detail: {
      breadcrumbTools: '道具棚',
      downloadCta: 'Release ZIP をダウンロード ↓',
      installCta: '3ステップ導入ガイド ↓',
      sourceCta: 'GitHub ソース ↗',
      highlightsTitle: '主な機能',
      installTitle: '3ステップ・クイック導入',
      copyHintLabel: 'Chrome / Edge / Arc / Brave で開く：',
      copyBtn: 'URLをコピー',
      copiedBtn: 'コピー済み ✓',
      privacyTitle: 'ローカルプライバシーと利用上の注意',
      faqTitle: 'よくある質問（FAQ）',
      backToShelf: 'どこでもドアで道具棚へ戻る'
    },
    notFound: {
      code: '404 // ANYWHERE_DOOR_MISSED',
      title: 'おっと、ドアを間違えました！',
      desc: 'お探しのページは存在しないか移動しました。下のドアからホームへお戻りください。',
      homeCta: 'ホームへ戻る'
    }
  }
};
