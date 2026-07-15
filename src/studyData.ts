export type Area = "strategy" | "management" | "technology";
export type Priority = "S" | "A" | "B";

export type FocusTopic = {
  id: string;
  area: Area;
  priority: Priority;
  title: string;
  oneLine: string;
  whyNow: string;
  remember: string;
  traps: string[];
  action: string;
};

export type FlashCard = {
  id: string;
  area: Area;
  term: string;
  answer: string;
  memory: string;
  priority: Priority;
};

export type PracticeQuestion = {
  id: string;
  area: Area;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

export const sourceLinks = [
  {
    label: "IPA 令和7年度 ITパスポート公開問題",
    url: "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
  },
  {
    label: "IPA 令和7年度 解答例",
    url: "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
  },
  {
    label: "IPA 令和6年度 ITパスポート公開問題",
    url: "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2024r06_ip_qs.pdf",
  },
  {
    label: "IPA 試験内容・出題範囲",
    url: "https://www3.jitec.ipa.go.jp/JitesCbt/html/about/range.html",
  },
  {
    label: "IPA シラバス Ver.6.5",
    url: "https://www.ipa.go.jp/shiken/syllabus/gaiyou.html",
  },
];

export const examFacts = [
  "100問、120分、四肢択一。1問に長居しないのが勝ち。",
  "出題目安はストラテジ35問、マネジメント20問、テクノロジ45問。",
  "総合600点以上、かつ各分野300点以上が必要。苦手分野の放置は危険。",
  "公開問題はCBTで出た問題から100問を公開したもの。完全一致狙いではなく、論点の再出題狙いで学ぶ。",
];

export const focusTopics: FocusTopic[] = [
  {
    id: "security",
    area: "technology",
    priority: "S",
    title: "セキュリティは最優先",
    oneLine: "迷ったらまずセキュリティ。近年は約2割級の最大得点源。",
    whyNow:
      "令和6・7年度ともセキュリティの比重が高く、ランサムウェア、認証、IDS、リスク対応、CIA、物理対策まで広く出ています。",
    remember: "守る対象は「機密性・完全性・可用性」。対策は「技術・人・物理」。",
    traps: [
      "IDSは検知、IPSは防御まで行う。",
      "リスク移転は保険や外部委託。リスク低減は対策して確率や影響を下げる。",
      "所有物認証はICカードやスマホ。知識認証はパスワード。生体認証は指紋や顔。",
    ],
    action: "毎日10分、セキュリティ用語だけを先に回す。",
  },
  {
    id: "generative-ai",
    area: "strategy",
    priority: "S",
    title: "生成AI・AIリスク",
    oneLine: "生成AIは『学習済みデータをもとに、指示に応じて新しい文章や画像を作るAI』。",
    whyNow:
      "令和7年度で生成AIの特徴やハルシネーションが出題。シラバス改訂でも生成AI関連が強化されています。",
    remember: "生成AI = 作るAI。ハルシネーション = それっぽい嘘。",
    traps: [
      "RPAは決められた作業の自動化。生成AIとは違う。",
      "予測AIは将来値の予測。生成AIはコンテンツ生成。",
      "生成AIの出力は必ず検証。個人情報や著作権にも注意。",
    ],
    action: "AI用語は『何をする技術か』で1行説明できるようにする。",
  },
  {
    id: "dx-business",
    area: "strategy",
    priority: "S",
    title: "DX・経営戦略",
    oneLine: "DXは『デジタルで仕事やビジネスモデルそのものを変える』こと。",
    whyNow:
      "令和7年度は経営戦略の出題が多く、VRIO、ERP、PoC、PoV、ハッカソン、フリーミアムなど幅広い用語が狙われています。",
    remember: "DXは変革。IT化は効率化。言葉の大きさが違う。",
    traps: [
      "PoCは実現できるか、PoVは価値があるか。",
      "KPIは途中経過の数値、KGIは最終ゴール。",
      "ERPは企業資源を統合管理するシステム。",
    ],
    action: "経営用語は略語の正式名称より『使う場面』を覚える。",
  },
  {
    id: "network",
    area: "technology",
    priority: "A",
    title: "ネットワーク・クラウド",
    oneLine: "プロトコルは『何の約束か』で覚える。",
    whyNow:
      "HTTP、DNS、IP、VPN、無線LAN、クラウドセキュリティは毎年のように形を変えて問われます。",
    remember: "DNSは住所帳、HTTPはWeb会話、VPNは安全なトンネル。",
    traps: [
      "WPA2/WPA3は無線LANの暗号化方式。WAPではない。",
      "SaaSはアプリを使う、PaaSは開発土台、IaaSはサーバなどの基盤。",
      "ゼロトラストは社内外を問わず毎回確認する考え方。",
    ],
    action: "ネットワークは用語カードで反射的に答えられるまで回す。",
  },
  {
    id: "database",
    area: "technology",
    priority: "A",
    title: "データベース・SQL",
    oneLine: "表、行、列、キー、正規化。ここだけで点になる。",
    whyNow:
      "主キー、外部キー、正規化、SQL集計は基本問題として繰り返し狙われます。",
    remember: "主キーは一人を特定する学生番号。外部キーは別表へのリンク。",
    traps: [
      "主キーは重複しない、NULLにしない。",
      "正規化は重複を減らして更新ミスを防ぐ。",
      "GROUP BYはグループごと、ORDER BYは並べ替え。",
    ],
    action: "SQLは日本語に直して読む。SELECTは『何を見たいか』。",
  },
  {
    id: "management",
    area: "management",
    priority: "A",
    title: "プロジェクト・サービス管理",
    oneLine: "マネジメントは『誰が、何を、どう管理するか』の問題。",
    whyNow:
      "WBS、アジャイル、SLA、ITIL、システム監査、情報セキュリティ監査が安定して出ます。",
    remember: "WBSは作業を分解。SLAはサービス品質の約束。",
    traps: [
      "監査は自分で作業を直す役ではなく、客観的に評価する役。",
      "アジャイルは短いサイクルで動く。ウォータフォールは工程を順に進める。",
      "インシデント管理は早く復旧。問題管理は根本原因を潰す。",
    ],
    action: "用語を『現場の役割』に置き換えて覚える。",
  },
  {
    id: "law",
    area: "strategy",
    priority: "A",
    title: "法務・コンプライアンス",
    oneLine: "法律は『何を守る法律か』だけ先に掴む。",
    whyNow:
      "個人情報保護、知的財産、情報流通プラットフォーム対処法、中小受託取引適正化法など、法改正系は狙われやすいです。",
    remember: "個人情報は本人を特定できる情報。著作権は作った人の権利。",
    traps: [
      "2026年最新シラバスでは下請法ではなく中小受託取引適正化法に注意。",
      "情報流通プラットフォーム対処法はネット上の違法・有害情報への対応。",
      "営業秘密は秘密管理性、有用性、非公知性が大事。",
    ],
    action: "法律名を見た瞬間に『守る対象』を言う練習をする。",
  },
  {
    id: "algorithm",
    area: "technology",
    priority: "B",
    title: "アルゴリズム・計算問題",
    oneLine: "苦手でも捨てない。出る形はかなり決まっている。",
    whyNow:
      "擬似言語、2進数、論理演算、表計算、割合計算は少数でも差がつく分野です。",
    remember: "ANDは両方OK、ORはどちらかOK、NOTは逆。",
    traps: [
      "割合は『比べる量 ÷ もとにする量』。",
      "ビットは0か1。バイトは8ビット。",
      "ループは変数がどう変わるかだけ追う。",
    ],
    action: "1日2問だけでいいので、手を動かして解く。",
  },
];

export const flashCards: FlashCard[] = [
  { id: "fc-01", area: "technology", priority: "S", term: "CIA", answer: "機密性、完全性、可用性の3要素。", memory: "秘密・正しい・使える。", },
  { id: "fc-02", area: "technology", priority: "S", term: "ランサムウェア", answer: "データを暗号化し、復旧と引き換えに金銭を要求するマルウェア。", memory: "身代金 = ransom。バックアップが命。", },
  { id: "fc-03", area: "technology", priority: "S", term: "ゼロデイ攻撃", answer: "修正パッチが出る前の脆弱性を突く攻撃。", memory: "対策する0日目に殴られる。", },
  { id: "fc-04", area: "technology", priority: "S", term: "DDoS攻撃", answer: "多数の端末から大量通信を送り、サービスを使えなくする攻撃。", memory: "みんなで押しかけて店を止める。", },
  { id: "fc-05", area: "technology", priority: "S", term: "ブルートフォース攻撃", answer: "可能なパスワードを総当たりで試す攻撃。", memory: "力技で全部試す。", },
  { id: "fc-06", area: "technology", priority: "S", term: "多要素認証", answer: "知識、所有物、生体など異なる要素を組み合わせる認証。", memory: "パスワード + スマホ + 指紋。", },
  { id: "fc-07", area: "technology", priority: "S", term: "IDS", answer: "侵入を検知して通知するシステム。", memory: "DはDetect。見つける係。", },
  { id: "fc-08", area: "technology", priority: "S", term: "IPS", answer: "侵入を検知し、遮断などの防御も行うシステム。", memory: "PはPrevent。止める係。", },
  { id: "fc-09", area: "technology", priority: "S", term: "CSIRT", answer: "セキュリティインシデントに対応する専門チーム。", memory: "事故ったら呼ぶ消防隊。", },
  { id: "fc-10", area: "technology", priority: "S", term: "デジタルフォレンジックス", answer: "不正アクセスなどの証拠を保全・解析する技術や手続き。", memory: "デジタル鑑識。", },
  { id: "fc-11", area: "strategy", priority: "S", term: "生成AI", answer: "学習済みデータをもとに、指示に応じて文章・画像などを生成するAI。", memory: "作るAI。", },
  { id: "fc-12", area: "strategy", priority: "S", term: "ハルシネーション", answer: "生成AIが事実と異なる内容をもっともらしく出力すること。", memory: "AIのそれっぽい嘘。", },
  { id: "fc-13", area: "strategy", priority: "S", term: "RPA", answer: "定型的な事務作業をソフトウェアロボットで自動化する仕組み。", memory: "ロボに事務作業を任せる。", },
  { id: "fc-14", area: "strategy", priority: "S", term: "PoC", answer: "新しいアイデアや技術が実現できるか小さく試すこと。", memory: "できるか実験。", },
  { id: "fc-15", area: "strategy", priority: "S", term: "PoV", answer: "導入する技術やサービスにビジネス価値があるか検証すること。", memory: "儲かるか、価値あるか。", },
  { id: "fc-16", area: "strategy", priority: "S", term: "KPI", answer: "目標達成に向けた途中経過を測る重要業績評価指標。", memory: "途中の点数表。", },
  { id: "fc-17", area: "strategy", priority: "A", term: "KGI", answer: "最終的に達成したいゴールを測る指標。", memory: "ゴールの点数表。", },
  { id: "fc-18", area: "strategy", priority: "A", term: "ERP", answer: "人・物・金など企業資源を統合管理するシステム。", memory: "会社の全部入り管理。", },
  { id: "fc-19", area: "strategy", priority: "A", term: "SCM", answer: "調達から販売までの供給連鎖を全体最適化する管理手法。", memory: "仕入れから売るまで一本化。", },
  { id: "fc-20", area: "strategy", priority: "A", term: "CRM", answer: "顧客との関係を管理し、満足度や売上向上を狙う手法。", memory: "お客さんと仲良くする管理。", },
  { id: "fc-21", area: "strategy", priority: "A", term: "VRIO分析", answer: "価値、希少性、模倣困難性、組織で競争優位を分析する。", memory: "V・R・I・Oで強みチェック。", },
  { id: "fc-22", area: "strategy", priority: "A", term: "フリーミアム", answer: "基本機能を無料にし、高機能版などで課金するビジネスモデル。", memory: "無料で入口、有料で本番。", },
  { id: "fc-23", area: "strategy", priority: "A", term: "ハッカソン", answer: "短期間で集中的に開発し、成果物やアイデアを競うイベント。", memory: "開発の短距離走。", },
  { id: "fc-24", area: "strategy", priority: "A", term: "DX", answer: "デジタル技術で業務やビジネスモデル、組織を変革すること。", memory: "ただのIT化ではなく変革。", },
  { id: "fc-25", area: "strategy", priority: "A", term: "GX", answer: "脱炭素社会に向け、エネルギーや産業構造を変革する取り組み。", memory: "Greenの変革。", },
  { id: "fc-26", area: "management", priority: "A", term: "WBS", answer: "プロジェクトの作業を階層的に分解したもの。", memory: "作業をバラす表。", },
  { id: "fc-27", area: "management", priority: "A", term: "SLA", answer: "サービス提供者と利用者の間で決めるサービス品質の合意。", memory: "サービスの約束。", },
  { id: "fc-28", area: "management", priority: "A", term: "ITIL", answer: "ITサービスマネジメントのベストプラクティス集。", memory: "ITサービス運用の教科書。", },
  { id: "fc-29", area: "management", priority: "A", term: "インシデント管理", answer: "障害や問い合わせに対応し、できるだけ早く通常状態へ戻す活動。", memory: "まず復旧。", },
  { id: "fc-30", area: "management", priority: "A", term: "問題管理", answer: "インシデントの根本原因を調べ、再発を防ぐ活動。", memory: "原因を潰す。", },
  { id: "fc-31", area: "management", priority: "A", term: "アジャイル", answer: "短いサイクルで開発と改善を繰り返す開発アプローチ。", memory: "小さく作って直す。", },
  { id: "fc-32", area: "management", priority: "A", term: "ウォータフォール", answer: "要件定義からテストまで工程を順番に進める開発モデル。", memory: "上流から下流へ流れる。", },
  { id: "fc-33", area: "management", priority: "A", term: "システム監査", answer: "情報システムの信頼性・安全性・効率性などを客観的に評価すること。", memory: "第三者目線でチェック。", },
  { id: "fc-34", area: "technology", priority: "A", term: "DNS", answer: "ドメイン名とIPアドレスを対応付ける仕組み。", memory: "ネットの住所帳。", },
  { id: "fc-35", area: "technology", priority: "A", term: "HTTP", answer: "WebブラウザとWebサーバが通信するためのプロトコル。", memory: "Webの会話ルール。", },
  { id: "fc-36", area: "technology", priority: "A", term: "VPN", answer: "インターネット上に仮想的な専用線を作り、安全に通信する技術。", memory: "安全なトンネル。", },
  { id: "fc-37", area: "technology", priority: "A", term: "SaaS", answer: "インターネット経由でアプリケーションを利用するクラウドサービス。", memory: "アプリを借りる。", },
  { id: "fc-38", area: "technology", priority: "A", term: "PaaS", answer: "アプリ開発や実行のための環境を提供するクラウドサービス。", memory: "開発土台を借りる。", },
  { id: "fc-39", area: "technology", priority: "A", term: "IaaS", answer: "サーバ、ストレージ、ネットワークなどの基盤を提供するクラウドサービス。", memory: "インフラを借りる。", },
  { id: "fc-40", area: "technology", priority: "A", term: "主キー", answer: "表の中の1件を一意に識別する列。", memory: "学生番号。", },
  { id: "fc-41", area: "technology", priority: "A", term: "外部キー", answer: "別の表の主キーを参照し、表同士を関連付ける列。", memory: "別表へのリンク。", },
  { id: "fc-42", area: "technology", priority: "A", term: "正規化", answer: "データの重複を減らし、更新ミスを防ぐために表を整理すること。", memory: "表をきれいに分ける。", },
  { id: "fc-43", area: "technology", priority: "B", term: "ビットとバイト", answer: "1ビットは0か1。1バイトは8ビット。", memory: "8ビットで1バイト。", },
  { id: "fc-44", area: "technology", priority: "B", term: "AND", answer: "両方の条件が真のときだけ真になる論理演算。", memory: "どっちもOK。", },
  { id: "fc-45", area: "technology", priority: "B", term: "OR", answer: "少なくとも一方の条件が真なら真になる論理演算。", memory: "どっちかOK。", },
  { id: "fc-46", area: "strategy", priority: "A", term: "個人情報", answer: "氏名、生年月日など特定の個人を識別できる情報。", memory: "その人だと分かる情報。", },
  { id: "fc-47", area: "strategy", priority: "A", term: "営業秘密", answer: "秘密管理性、有用性、非公知性を満たす事業上有用な情報。", memory: "秘密・役立つ・知られてない。", },
  { id: "fc-48", area: "strategy", priority: "A", term: "情報流通プラットフォーム対処法", answer: "大規模SNS等に違法・有害情報への迅速対応や透明性確保を求める法律。", memory: "ネット上の有害情報対策。", },
  { id: "fc-49", area: "strategy", priority: "A", term: "中小受託取引適正化法", answer: "発注者と受注者の取引適正化や価格転嫁を図る法律。", memory: "中小受託者を守る取引ルール。", },
  { id: "fc-50", area: "technology", priority: "S", term: "CRL", answer: "失効した電子証明書の一覧。", memory: "使っちゃダメ証明書リスト。", },
];

export const practiceQuestions: PracticeQuestion[] = [
  {
    id: "q-01",
    area: "strategy",
    prompt: "生成AIの説明として最も近いものはどれ？",
    options: [
      "決められた手順の事務作業だけを自動実行する仕組み",
      "学習済みデータをもとに、指示に応じて文章や画像などを作るAI",
      "社内の経営資源を統合管理する業務システム",
      "ネットワーク上の通信を暗号化する仕組み",
    ],
    answerIndex: 1,
    explanation: "生成AIは文章・画像・音声などのコンテンツを生成するAI。定型作業の自動化はRPAです。",
  },
  {
    id: "q-02",
    area: "strategy",
    prompt: "ハルシネーションとは？",
    options: [
      "AIが自律的に人類の知能を超える転換点",
      "AIが本物そっくりの動画を生成する技術",
      "AIが事実と異なる内容をもっともらしく出力する現象",
      "同じ意見ばかり見て考えが偏るSNS上の現象",
    ],
    answerIndex: 2,
    explanation: "ハルシネーションは『それっぽい嘘』。生成AIの出力は検証が必要です。",
  },
  {
    id: "q-03",
    area: "technology",
    prompt: "情報セキュリティの3要素 CIA の組合せは？",
    options: [
      "機密性・完全性・可用性",
      "機密性・拡張性・可搬性",
      "継続性・完全性・可視性",
      "互換性・即時性・安全性",
    ],
    answerIndex: 0,
    explanation: "CIAはConfidentiality、Integrity、Availability。秘密・正しい・使えるです。",
  },
  {
    id: "q-04",
    area: "technology",
    prompt: "IDSの役割として正しいものは？",
    options: [
      "侵入を検知する",
      "失効した電子証明書を一覧化する",
      "ドメイン名をIPアドレスに変換する",
      "Webサーバとブラウザの通信を定める",
    ],
    answerIndex: 0,
    explanation: "IDSはIntrusion Detection System。検知が中心です。IPSは防御も行います。",
  },
  {
    id: "q-05",
    area: "strategy",
    prompt: "PoCの説明として最も近いものは？",
    options: [
      "導入後のサービス品質を利用者と提供者で合意すること",
      "新しい技術やアイデアが実現できるか小さく検証すること",
      "顧客情報を分析して関係を深めること",
      "企業資源を統合して管理すること",
    ],
    answerIndex: 1,
    explanation: "PoCは概念実証。まず『できるか』を小さく試します。",
  },
  {
    id: "q-06",
    area: "strategy",
    prompt: "KPIの説明として正しいものは？",
    options: [
      "最終的な経営目標そのもの",
      "目標達成までの途中経過を測る重要な指標",
      "外部キーで参照される一意な列",
      "セキュリティ事故に対応する専門チーム",
    ],
    answerIndex: 1,
    explanation: "KPIは途中の指標、KGIは最終ゴールの指標です。",
  },
  {
    id: "q-07",
    area: "management",
    prompt: "SLAとは？",
    options: [
      "作業を階層的に分解した表",
      "サービス品質に関する利用者と提供者の合意",
      "短いサイクルで開発を繰り返す手法",
      "セキュリティ対策の専門組織",
    ],
    answerIndex: 1,
    explanation: "SLAはサービスレベル合意。稼働率や応答時間などを約束します。",
  },
  {
    id: "q-08",
    area: "technology",
    prompt: "DNSの役割は？",
    options: [
      "ドメイン名とIPアドレスを対応付ける",
      "表のデータ重複を減らす",
      "失効証明書を一覧化する",
      "侵入を検知する",
    ],
    answerIndex: 0,
    explanation: "DNSはネットの住所帳。example.com のような名前をIPアドレスに対応付けます。",
  },
  {
    id: "q-09",
    area: "technology",
    prompt: "SaaSの例として最も近いものは？",
    options: [
      "仮想サーバやストレージだけを借りる",
      "アプリケーションをインターネット経由で利用する",
      "開発環境だけを借りる",
      "社内LANだけで使う物理サーバ",
    ],
    answerIndex: 1,
    explanation: "SaaSはアプリを借りる。PaaSは開発土台、IaaSはインフラです。",
  },
  {
    id: "q-10",
    area: "technology",
    prompt: "主キーの性質として正しいものは？",
    options: [
      "表の行を一意に識別できる",
      "必ず別の表の列を参照する",
      "重複してもよい",
      "並べ替え専用の列である",
    ],
    answerIndex: 0,
    explanation: "主キーは1件を特定する列。重複しない、NULLにしないが基本です。",
  },
  {
    id: "q-11",
    area: "technology",
    prompt: "ランサムウェア被害の軽減策として最も有効なのは？",
    options: [
      "重要データのバックアップを取り、復元手順も確認する",
      "同じパスワードを複数サービスで使う",
      "OS更新を止める",
      "管理者権限を全員に配る",
    ],
    answerIndex: 0,
    explanation: "暗号化されても復元できるよう、バックアップと復元確認が重要です。",
  },
  {
    id: "q-12",
    area: "management",
    prompt: "インシデント管理の主目的は？",
    options: [
      "根本原因を分析して再発防止策を設計する",
      "サービスをできるだけ早く通常状態に戻す",
      "経営資源を統合管理する",
      "法律違反の罰則を決める",
    ],
    answerIndex: 1,
    explanation: "インシデント管理はまず復旧。根本原因を潰すのは問題管理です。",
  },
  {
    id: "q-13",
    area: "technology",
    prompt: "1バイトは何ビット？",
    options: ["2ビット", "4ビット", "8ビット", "16ビット"],
    answerIndex: 2,
    explanation: "1バイトは8ビット。これは即答できるようにします。",
  },
  {
    id: "q-14",
    area: "strategy",
    prompt: "DXの説明として最も適切なのは？",
    options: [
      "紙の資料をPDFにするだけの作業",
      "デジタル技術で業務やビジネスモデルを変革すること",
      "温室効果ガス排出を完全に無視すること",
      "社内ネットワークを無線化することだけ",
    ],
    answerIndex: 1,
    explanation: "DXは単なるIT化ではなく、仕事やビジネスの変革です。",
  },
  {
    id: "q-15",
    area: "strategy",
    prompt: "営業秘密の3要件として正しい組合せは？",
    options: [
      "秘密管理性・有用性・非公知性",
      "完全性・可用性・機密性",
      "希少性・模倣困難性・組織",
      "知識・所有物・生体",
    ],
    answerIndex: 0,
    explanation: "営業秘密は『秘密に管理』『役に立つ』『知られていない』の3つです。",
  },
  {
    id: "q-16",
    area: "technology",
    prompt: "AND演算で真になる条件は？",
    options: [
      "どちらか一方が真",
      "両方が真",
      "両方が偽",
      "必ず真",
    ],
    answerIndex: 1,
    explanation: "ANDは『両方OK』のときだけ真です。",
  },
  {
    id: "q-17",
    area: "strategy",
    prompt: "情報流通プラットフォーム対処法に近いテーマは？",
    options: [
      "ネット上の違法・有害情報への対応",
      "電子証明書の失効リスト管理",
      "開発作業の分解",
      "データベースの正規化",
    ],
    answerIndex: 0,
    explanation: "大規模SNSなどに、違法・有害情報への迅速対応や透明性確保を求める法律です。",
  },
  {
    id: "q-18",
    area: "technology",
    prompt: "CRLとは？",
    options: [
      "失効した電子証明書の一覧",
      "プロジェクトの作業分解表",
      "ネットワークの住所帳",
      "企業資源管理システム",
    ],
    answerIndex: 0,
    explanation: "CRLはCertificate Revocation List。使ってはいけない証明書リストです。",
  },
];

export const weeklyPlan = [
  {
    day: "Day 1",
    title: "セキュリティだけやる日",
    tasks: ["CIA", "ランサムウェア", "認証3要素", "IDS/IPS", "リスク対応"],
  },
  {
    day: "Day 2",
    title: "AI・DXを固める日",
    tasks: ["生成AI", "ハルシネーション", "RPA", "PoC/PoV", "DXとIT化の違い"],
  },
  {
    day: "Day 3",
    title: "経営用語をつぶす日",
    tasks: ["KPI/KGI", "ERP", "SCM", "CRM", "VRIO"],
  },
  {
    day: "Day 4",
    title: "マネジメントを絵で覚える日",
    tasks: ["WBS", "SLA", "ITIL", "アジャイル", "監査"],
  },
  {
    day: "Day 5",
    title: "ネットワーク・DBの日",
    tasks: ["DNS", "HTTP", "VPN", "SaaS/PaaS/IaaS", "主キー/外部キー"],
  },
  {
    day: "Day 6",
    title: "計算とひっかけの日",
    tasks: ["ビット/バイト", "AND/OR", "割合", "SQLの読み方", "擬似言語を2問"],
  },
  {
    day: "Day 7",
    title: "模試っぽく回す日",
    tasks: ["クイズ全問", "間違えたカードだけ復習", "公式PDFで問題文に慣れる"],
  },
];
