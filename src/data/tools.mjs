export const TOOLS = [
  {
    idNum: '01',
    slug: 'x-mutual-cleaner',
    version: 'v1.0.0',
    platform: 'Chrome MV3',
    license: '100% Local',
    releaseUrl: 'https://github.com/dolaworks/extensions/releases',
    sourceUrl: 'https://github.com/dolaworks/extensions/tree/main/extensions/x-mutual-cleaner',
    tags: ['Dry-run', 'Local Only', 'Rate-Limited'],
    iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m17 11 2 2 4-4"/></svg>`,
    locales: {
      en: {
        name: 'X Mutual Cleaner',
        metaTitle: 'X Mutual Cleaner — Unfollow Non Followers on X Safely (Chrome Extension) | DolaWorks',
        tagline: 'Find, highlight, and safely unfollow non followers on X Following with high-follower protection and ratio rules.',
        metaDescription: 'Free local-first Chrome MV3 extension to check and safely unfollow non followers on X (Twitter). Preview non-mutuals with high-follower protection, ratio filtering, and rate-limited cleanup.',
        mockup: {
          panelTitle: 'X Mutual Cleaner // v1.0.0',
          panelBadge: 'Dry-run',
          nonMutualBadge: 'Non-Mutual',
          protectedBadge: 'Protected',
          statScanned: 'Scanned',
          statMarked: 'Marked',
          statProtected: 'Protected'
        },
        features: [
          {
            badge: 'Dry-run',
            badgeTone: 'amber',
            title: 'Preview & Highlight Only Mode',
            desc: 'Scan your X Following page and highlight non-mutual accounts in-page without unfollowing anyone until you explicitly confirm.'
          },
          {
            badge: 'Protected',
            badgeTone: 'blue',
            title: 'High-Follower Protection',
            desc: 'Set a follower threshold (e.g. >= 10,000) to automatically protect creators, media outlets, and official accounts from cleanup.'
          },
          {
            badge: 'Followers / Following',
            badgeTone: 'pink',
            title: 'Follower-to-Following Ratio Filter',
            desc: 'Filter accounts by Followers / Following ratio (>= or <=) and choose whether matching accounts are kept, marked, or queued.'
          },
          {
            badge: 'Rate-Limited',
            badgeTone: 'red',
            title: 'Jittered & Pause-Ready Cleanup',
            desc: 'Batch unfollow with randomized safety delays, per-run caps, instant pause/stop controls, and real-time progress counters.'
          }
        ],
        installSteps: [
          {
            num: '01',
            title: 'Download & Unzip Release',
            desc: 'Download the latest x-mutual-cleaner Release ZIP from GitHub and extract it to a local folder.'
          },
          {
            num: '02',
            title: 'Enable Developer Mode',
            desc: 'Open chrome://extensions in Chrome, Edge, Arc, or Brave and toggle on Developer mode in the top-right corner.'
          },
          {
            num: '03',
            title: 'Load Unpacked & Open X',
            desc: 'Click "Load unpacked", select the extracted folder, then open your X Following page to start scanning.'
          }
        ],
        privacy: {
          p1: 'X Mutual Cleaner runs 100% locally inside your browser on x.com and twitter.com. Rule settings are saved only in chrome.storage.local — zero external requests, zero telemetry, and zero Cookie or Token reading.',
          p2: 'Safety Notice: This is an unofficial community tool. Mass unfollowing can trigger X platform rate limits. Always start in Dry-run mode to review flagged accounts before running small, rate-limited batches.'
        },
        faq: [
          {
            q: 'How do I update or uninstall the extension?',
            a: 'To update, download the new Release ZIP, replace the extracted folder contents, and click the Reload icon in chrome://extensions. To uninstall, click Remove on the extension card.'
          },
          {
            q: 'Will this get my X account banned or rate-limited?',
            a: 'The extension uses randomized delays and a per-run cap to reduce risk, and never runs silently in the background. However, X enforces strict rate limits on rapid unfollowing—use Dry-run first and clean in small batches.'
          },
          {
            q: 'Why are some accounts marked as missing follower counts and skipped?',
            a: 'X loads profile metrics lazily while scrolling. If follower counts have not been observed yet for an account, the extension conservatively skips it to avoid accidental unfollowing.'
          },
          {
            q: 'Which browsers are supported?',
            a: 'Any Chromium-based browser supporting Manifest V3 unpacked extensions, including Google Chrome, Microsoft Edge, Arc, and Brave.'
          }
        ]
      },
      zh: {
        name: 'X Mutual Cleaner（推特未互关清理助手）',
        metaTitle: 'X Mutual Cleaner — 推特批量取关未互关 Chrome 扩展（纯本地限速清理）| DolaWorks',
        tagline: '在 X（Twitter）Following 页面纯本地检测并安全执行推特批量取关未互关，支持高粉保护、粉关比过滤与限速清理。',
        metaDescription: '免费纯本地运行的 Chrome MV3 扩展：在 X（Twitter）Following 页面一键高亮并推特批量取关未互关账号，支持高粉保护规则、粉关比过滤与随机抖动限速清理。',
        mockup: {
          panelTitle: 'X Mutual Cleaner // v1.0.0',
          panelBadge: '仅标记预览',
          nonMutualBadge: '未互关',
          protectedBadge: '高粉保护',
          statScanned: '已扫描',
          statMarked: '待审阅',
          statProtected: '已保护'
        },
        features: [
          {
            badge: 'Dry-run',
            badgeTone: 'amber',
            title: '仅标记预览模式（不误删）',
            desc: '打开 X Following 页面即可本地识别并高亮所有“你已关注但对方未回关”的账号，先预览、勾选、排除，再决定是否清理。'
          },
          {
            badge: 'Protected',
            badgeTone: 'blue',
            title: '高粉保护规则',
            desc: '自定义粉丝数阈值（如 >= 10,000），命中大 V、媒体号或官方账号时自动保留，避免误伤重要关注对象。'
          },
          {
            badge: 'Followers / Following',
            badgeTone: 'pink',
            title: '粉关比精准过滤',
            desc: '支持按「粉丝数 / 关注数」比例（>= 或 <=）精细筛选，并可独立选择命中后的动作：保留、纳入清理或仅标记。'
          },
          {
            badge: 'Rate-Limited',
            badgeTone: 'red',
            title: '限速安全清理与一键暂停',
            desc: '内置随机抖动间隔、单次清理数量上限与实时进度统计，支持随时一键暂停或停止，绝不在后台静默取关。'
          }
        ],
        installSteps: [
          {
            num: '01',
            title: '下载 Release 压缩包并解压',
            desc: '前往 GitHub Release 下载最新 x-mutual-cleaner ZIP 包，并解压到本地固定文件夹。'
          },
          {
            num: '02',
            title: '开启浏览器开发者模式',
            desc: '在 Chrome / Edge / Arc / Brave 地址栏打开 chrome://extensions，打开右上角「开发者模式」开关。'
          },
          {
            num: '03',
            title: '加载已解压扩展并打开 X',
            desc: '点击「加载已解压的扩展程序」选中解压目录，打开 X 的 Following 页面即可在右下角看到控制面板。'
          }
        ],
        privacy: {
          p1: '本插件为纯本地运行的 Chrome Manifest V3 扩展，仅在您主动访问 x.com / twitter.com 时读取当前页面已加载 DOM 与前端统计数据。规则配置仅存于本地 chrome.storage.local，零 Cookie/Token 读取、零外部请求、零后台静默取关。',
          p2: '风险提示：本工具为非官方社区插件。短时间内批量取关存在触发 X 平台频率限制（Rate Limit）的风险，建议优先使用「仅标记预览」审阅名单后再分批小量执行。'
        },
        faq: [
          {
            q: '如何更新或卸载插件？',
            a: '更新时只需下载新版 Release ZIP 覆盖解压目录，并在 chrome://extensions 页面点击刷新按钮即可；卸载直接点击「移除」。'
          },
          {
            q: '使用它会导致 X 账号被封禁或限流吗？',
            a: '插件内置随机安全延迟与单次上限保护，且所有取关均需您在当前页面显式触发。但 X 平台对高频取关有风控限制，请务必先用 Dry-run 模式预览并分批小量清理。'
          },
          {
            q: '为什么部分账号会显示“缺失粉丝数被保守跳过”？',
            a: 'X 页面采用滚动懒加载策略，部分尚未加载出完整资料数据的账号无法获取准确粉丝数。为防止误删高粉账号，插件会保守跳过此类账号。'
          },
          {
            q: '支持哪些浏览器？',
            a: '支持所有兼容 Chrome Manifest V3 的 Chromium 内核浏览器，包括 Google Chrome、Microsoft Edge、Arc 与 Brave。'
          }
        ]
      },
      ja: {
        name: 'X Mutual Cleaner',
        metaTitle: 'X Mutual Cleaner — X 片思い解除 拡張機能（Chrome ローカル完結・安全整理）| DolaWorks',
        tagline: 'X（Twitter）のフォロー中一覧で片思いアカウントをローカル検出し、高フォロワー保護・FF比ルール付きで安全に整理できる X 片思い 解除 拡張機能。',
        metaDescription: '100%ローカル実行の無料 Chrome MV3 拡張機能。X（Twitter）のFollowingページで片思いアカウントをプレビュー表示し、高フォロワー保護やFF比ルール付きで安全に X 片思い解除・整理ができます。',
        mockup: {
          panelTitle: 'X Mutual Cleaner // v1.0.0',
          panelBadge: 'Dry-run',
          nonMutualBadge: '片思い',
          protectedBadge: '保護対象',
          statScanned: '解析済み',
          statMarked: '候補',
          statProtected: '保護'
        },
        features: [
          {
            badge: 'Dry-run',
            badgeTone: 'amber',
            title: 'プレビュー＆ハイライト専用モード',
            desc: 'XのFollowingページをローカルでスキャンし、片思いアカウントを色分け表示。明示的に実行するまでフォロー解除は行いません。'
          },
          {
            badge: 'Protected',
            badgeTone: 'blue',
            title: '高フォロワー保護ルール',
            desc: 'フォロワー数のしきい値（例：10,000以上）を設定し、インフルエンサーや公式アカウントを誤って解除しないよう自動保護します。'
          },
          {
            badge: 'Followers / Following',
            badgeTone: 'pink',
            title: 'FF比（フォロワー/フォロー比）フィルター',
            desc: 'Followers / Following の比率（>= / <=）で精密に条件指定し、一致したアカウントを「保護」「整理候補」「マークのみ」から選択できます。'
          },
          {
            badge: 'Rate-Limited',
            badgeTone: 'red',
            title: 'ランダム遅延＆即時停止コントロール',
            desc: 'ランダムな安全待機時間と1回あたりの上限数を内蔵。進捗をリアルタイム表示し、いつでもワンクリックで一時停止・中止できます。'
          }
        ],
        installSteps: [
          {
            num: '01',
            title: 'Release ZIP をダウンロード＆解凍',
            desc: 'GitHub Releases から最新の x-mutual-cleaner ZIP をダウンロードし、ローカルフォルダに解凍します。'
          },
          {
            num: '02',
            title: 'デベロッパーモードを有効化',
            desc: 'Chrome / Edge / Arc / Brave で chrome://extensions を開き、右上の「デベロッパーモード」をオンにします。'
          },
          {
            num: '03',
            title: 'パッケージ化されていない拡張機能を読み込む',
            desc: '解凍したフォルダを選択して読み込み、X の Following ページを開くと右下にパネルが表示されます。'
          }
        ],
        privacy: {
          p1: '本ツールはブラウザ内のみで動作する Chrome Manifest V3 拡張機能です。設定は chrome.storage.local にのみ保存され、Cookie や Token の読み取り、外部サーバーへの通信、バックグラウンドでの自動解除は一切行いません。',
          p2: 'ご注意：非公式のコミュニティ拡張機能です。短時間での連続解除は X のレート制限（Rate Limit）に抵触する恐れがあります。まず Dry-run モードで確認し、少人数ずつ分割して実行してください。'
        },
        faq: [
          {
            q: 'アップデートやアンインストール方法は？',
            a: '新しい Release ZIP でフォルダを上書きし、chrome://extensions で再読み込みボタンを押すだけで更新できます。削除する場合は「削除」をクリックしてください。'
          },
          {
            q: 'アカウント凍結やレート制限のリスクはありますか？',
            a: 'ランダム遅延と回数上限を設けていますが、X 側の連続操作制限を受ける可能性はゼロではありません。必ず Dry-run で絞り込み、少回数に分けてご利用ください。'
          },
          {
            q: '一部のアカウントが「フォロワー数未取得のためスキップ」になるのはなぜ？',
            a: 'X の仕様上、スクロール時に統計データがまだ読み込まれていないアカウントが存在します。誤解除を防ぐため、数値未取得のアカウントは安全側としてスキップします。'
          },
          {
            q: 'どのブラウザに対応していますか？',
            a: 'Google Chrome、Microsoft Edge、Arc、Brave など、Manifest V3 に対応した Chromium 系ブラウザで動作します。'
          }
        ]
      }
    }
  }
];
