// サイトの日本語の文章すべて。en.js と同じ形です。

const ja = {
  dir: "ltr",
  meta: { title: "Yasser Mohamed · フルスタックエンジニア" },
  nav: { label: "メインメニュー", language: "言語", projects: "プロジェクト", experience: "経歴", skills: "スキル", contact: "連絡先" },

  profile: {
    name: "Yasser Mohamed",
    fullName: "ヤーセル ナセル ザキ ザキ モハメド",
    title: "シニア フルスタック ソフトウェアエンジニア / インテグレーター",
    tagline: "本業では工場のロボット制御システムを、フリーランスでは Next.js と ASP.NET Core の Web プラットフォームを開発しています。",
    summary:
      "日本の工場向けに、倉庫・ロボット制御システムを7年以上開発してきました。PLC や組込み機器を、バックエンドサービス、データベース、API、オペレーター画面とつなぐ仕事です。2024年からはフリーランスとして、Azure 上で動く Next.js・React・ASP.NET Core のフルスタック Web プラットフォームの開発と公開も行っています。",
    about: "日本在住。アラビア語・英語・日本語（JLPT N2）を話します。",
  },

  home: {
    seeProjects: "プロジェクトを見る",
    inNumbers: "数字で見る",
    projects: "プロジェクト",
    experience: "経歴",
    skills: "スキル",
    education: "学歴・資格",
    contactTitle: "お問い合わせ",
    contactText: "メールや LinkedIn でご連絡いただくか、GitHub でコードをご覧ください。",
    copyEmail: "メールアドレスをコピー",
    emailCopied: "コピーしました",
    cv: [
      { label: "履歴書（PDF）", file: "/cv/Yasser_Mohamed_Rirekisho.pdf", name: "履歴書_ヤーセル.pdf" },
      { label: "職務経歴書（PDF）", file: "/cv/Yasser_Mohamed_Shokumu_Keirekisho.pdf", name: "職務経歴書_ヤーセル.pdf" },
    ],
    floorLabel: "保管ラックと、生産ラインへ部品を運ぶロボットがある倉庫フロアの図",
  },

  stats: [
    { value: "7+", label: "年間、本番システムを開発" },
    { value: "130", label: "台のロボットを1つのシステムで制御" },
    { value: "6", label: "件の製造業向け工場プロジェクト" },
    { value: "3", label: "言語：アラビア語・英語・日本語" },
  ],

  projects: [
    {
      slug: "egyishop",
      name: "EgyIShop",
      kind: "個人プロジェクト · オンラインマーケットプレイス",
      summary: "エジプトの小規模店舗が商品を出品し、購入者が InstaPay で注文・支払いできる、アラビア語と英語のマーケットプレイスです。",
      points: [
        "購入者・販売者・管理者の3つのロールと、それぞれ専用のページ",
        "支払い証明、キャンセル申請、注文拒否を含む注文フロー",
        "レート制限、ファイル内容によるアップロード検査、確実なログアウト、ハッシュ化した閲覧数カウント",
        "GitHub Actions から Azure App Service への CI/CD",
      ],
      tags: ["ASP.NET Core", ".NET 10", "Next.js", "React", "SQL Server", "Azure"],
      link: { href: "/projects/egyishop/", label: "ケーススタディを読む" },
    },
    {
      name: "WaterIShop",
      kind: "フリーランス · オンラインマーケットプレイス",
      summary: "最大のフリーランス案件です。すべてのアカウントが購入も販売もできるマーケットプレイスを、一から最後まで開発しました。",
      points: [
        "WhatsApp（Meta Cloud API）とメールのワンタイムコードによるパスワードレスログイン",
        "自動更新とデバイスごとのログアウトに対応した JWT セッション、HMAC 署名付きの WhatsApp Webhook",
        "バリエーション付きの商品カタログ、マネージド ID による Azure Blob への画像アップロード、レコメンド",
        "IP ごと・アカウントごとのレート制限、ログのマスキング、ハッシュ化した訪問者 ID、アカウント削除",
      ],
      tags: ["ASP.NET Core", "Next.js", "Azure SQL", "WhatsApp Cloud API", "GitHub Actions"],
      note: "クライアント案件のため、ソースコードは非公開です。",
    },
    {
      name: "倉庫・ロボット制御システム",
      kind: "Meiwa e-Tec · 工場のデジタル化",
      summary: "トヨタ、デンソー、ナブテスコなどのメーカー向けに、保管エリアと生産ラインの間で部品を搬送するシステムです。",
      points: [
        "ロボットへの搬送指示を出す .NET マイクロサービス（Minimal API、Worker Service、gRPC）",
        "TCP/IP による PLC・組込み機器とのリアルタイム通信",
        "機器の値のリアルタイム監視、コマンドの再送、マップ上でのロボット追跡ができるオペレーター画面（MQTT で更新）",
        "お客様の工場での現地試験・立ち上げ",
      ],
      tags: [".NET", "gRPC", "MQTT", "TCP/IP", "SQL Server", "Oracle", "Blazor"],
      note: "お客様向けの業務のため、公開できるコードや画面はありません。",
    },
    {
      name: "EC ストアフロント",
      kind: "コードサンプル · React",
      summary: "React 19 と Vite で作った、DummyJSON REST API を使うシングルページのショッピングアプリです。",
      points: [
        "絞り込みと並べ替え付きの商品一覧、商品詳細、カート",
        "在庫上限をチェックし、localStorage に保存するカート",
        "セッション復元付きの JWT ログイン、ユーザーページ、404 ページ",
      ],
      tags: ["React 19", "Vite", "Redux Toolkit", "React Router", "SCSS"],
      link: { href: "https://github.com/YasserMohamed93/ECommerce", label: "GitHub でコードを見る" },
    },
  ],

  experience: [
    {
      role: "ソフトウェアエンジニア",
      org: "Meiwa e-Tec",
      when: "2019年12月 – 現在",
      about:
        "工場のデジタル化：製造業のお客様向けに、2〜7人のチームで倉庫・ロボット制御システムを開発。チームリーダーの経験があり、お客様との技術窓口も担当しています。",
      items: [
        { name: "高岡：BEV 向け倉庫制御システム、ロボット80台", when: "2024 – 現在" },
        { name: "CI Medical：倉庫制御システム、ロボット130台", when: "2023 – 2024" },
        { name: "ナブテスコ：倉庫制御システム、加工・組立ライン", when: "2021 – 2023" },
        { name: "SPS 堤工場：AGV・MIO・SIO の API 連携", when: "2021" },
        { name: "デンソー工場：倉庫制御システムの API", when: "2020 – 2021" },
        { name: "トヨタ：AI によるエンジン音解析の確認システム", when: "2020" },
      ],
    },
    {
      role: "フリーランス フルスタック Web 開発者",
      org: "個人事業",
      when: "2024 – 現在",
      about: "お客様の Web サイトや Web アプリケーションを、設計、開発、ホスティング、ドメインと DNS、保守まで一貫して担当しています。",
      items: [],
    },
    {
      role: "フリーランス 翻訳・通訳（日本語）",
      org: "日本語・アラビア語・英語",
      when: "2021 – 現在",
      about: "在日エジプト大使館とエジプト文化事務所の翻訳・調整業務、技術文書や医療文書の翻訳、通訳を行っています。",
      items: [],
    },
  ],

  skills: [
    { group: "バックエンド", items: [".NET 8 / .NET 10", "ASP.NET Core Web API", "Minimal API", "Worker Service", "gRPC", "Entity Framework", "Dapper", "Node.js"] },
    { group: "フロントエンド", items: ["React", "Next.js", "Blazor", "ASP.NET MVC", "WinForms", "HTML", "CSS / SCSS"] },
    { group: "データベース", items: ["SQL Server / Azure SQL", "Oracle", "MySQL", "スキーマ設計", "ストアドプロシージャ"] },
    { group: "システム連携", items: ["REST API", "gRPC", "MQTT", "TCP/IP", "PLC・組込み機器", "WhatsApp Cloud API", "JWT"] },
    { group: "クラウド・DevOps", items: ["Azure App Service", "Azure Blob Storage", "Managed Identity", "AWS", "GitHub Actions", "Azure DevOps", "Git"] },
    { group: "プログラミング言語", items: ["C#", "JavaScript", "SQL"] },
  ],

  education: [
    { name: "電子通信工学 学士", where: "アラブ科学技術海事アカデミー（エジプト）" },
    { name: "組込みシステム ディプロマ", where: "AMIT Learning（エジプト）" },
    { name: "無線システムとバックボーンネットワーク", where: "NTI（エジプト、6か月コース）" },
    { name: "JLPT N2", where: "日本語能力試験、2020年12月" },
    { name: "NRSC 2015 第7位", where: "VHDL による OFDMA 物理層プロジェクト" },
  ],

  orderRoute: {
    label: "注文ステータス：支払い待ち、確定、発送済み、配達完了。発送前の注文は、キャンセルまたは拒否で終わることがあります。",
    stations: [
      { name: "支払い待ち", detail: "InstaPay の支払い証明をアップロード済み" },
      { name: "確定", detail: "販売者が支払いを確認" },
      { name: "発送済み", detail: "購入者へ配送中" },
      { name: "配達完了", detail: "注文完了" },
    ],
    cancelled: "キャンセルまたは拒否",
  },

  egyishop: {
    title: "EgyIShop ケーススタディ",
    description: "ASP.NET Core、Next.js、Azure で開発した、エジプトの小規模店舗向けの2言語対応オンラインマーケットプレイス。",
    back: "← すべてのプロジェクト",
    lede: "エジプトの小規模店舗が商品を出品し、購入者が InstaPay で注文・支払いできる、2言語対応のオンラインマーケットプレイスです。",
    meta: [
      ["担当", "一人でフルスタック開発：設計、API、データベース、フロントエンド、デプロイ"],
      ["開発期間", "2026年10月〜11月"],
      ["稼働環境", "Azure App Service、Azure SQL、Azure Blob Storage"],
    ],
    figuresLabel: "プロジェクトの規模",
    figures: [
      { value: "3", label: "ロール：購入者・販売者・管理者" },
      { value: "35", label: "Web アプリのページ数" },
      { value: "10", label: "API コントローラー" },
      { value: "21", label: "データベースのテーブル" },
      { value: "2", label: "言語：アラビア語と英語" },
      { value: "5 MB", label: "画像サイズの上限（内容で検査）" },
    ],
    routeTitle: "すべての注文は1本の流れをたどります",
    routeText: "購入者は InstaPay で店舗に支払い、スクリーンショットをアップロードします。それが済んで初めて、販売者は注文を先に進められます。",
    routeNotes: [
      { bold: "確定前", text: "は、購入者がすぐにキャンセルできます。" },
      { bold: "確定後", text: "は、購入者はキャンセルを申請するだけで、販売者が承認または却下します。" },
      { bold: "発送まで", text: "は、販売者が注文を拒否できます。" },
    ],
    problemTitle: "小規模店舗は SNS で販売しており、購入者は店を見つけることも信頼することもできない",
    problemText:
      "エジプトの多くの小規模事業者は、Facebook と Instagram の投稿だけで販売しています。購入者は店舗をまたいで検索したり、商品を比較したり、信頼できる相手かを確かめたりできず、注文はすべて個別メッセージで手作業でやり取りされます。",
    answerTitle: "EgyIShop は各店舗に、本格的なショップと注文管理とモデレーションを提供します",
    answerText:
      "各販売者は、専用アドレスを持つショップページ、バリエーション付きの商品カタログ、注文システムを使えます。支払いには、エジプトの購入者がすでに使っている InstaPay を使います。管理者は商品・ユーザー・店舗に関する通報を確認し、悪質な利用者を排除できます。",
    rolesTitle: "3種類のユーザーと、それぞれ専用のツール",
    roles: [
      {
        who: "購入者",
        items: [
          "カテゴリと地域で商品や店舗を閲覧",
          "類似商品と、この商品を見た人が見たほかの商品",
          "カート、購入手続き、InstaPay の支払い証明アップロード",
          "注文の追跡、キャンセルまたはキャンセル申請",
          "購入した商品だけをレビュー",
          "商品・ユーザー・店舗を通報",
        ],
      },
      {
        who: "販売者",
        items: [
          "所在地と SNS リンク付きのショップページ",
          "画像と、サイズや色などのバリエーション付きの商品",
          "商品・バリエーションごとの1日の販売上限（任意）",
          "支払いの確認、発送済み・配達完了の登録、または拒否",
          "売上と商品閲覧数の統計",
          "新しい注文ごとのメール通知",
        ],
      },
      {
        who: "管理者",
        items: [
          "プラットフォームの統計と人気ランキングのダッシュボード",
          "販売者に1〜12か月のサブスクリプションを付与",
          "通報の確認：未対応・解決済み・却下",
          "カテゴリと店舗タイプの管理",
          "お問い合わせと出店申請の受信箱",
          "ユーザーの詳細、ロール、通報されたアカウント",
        ],
      },
    ],
    archTitle: "ASP.NET Core API の上に Next.js フロントエンド",
    archText:
      "API は機能ごとのサービス（アカウント、商品、注文、店舗、レビュー、通報、管理、ストレージ、メッセージ）に分かれ、リクエスト・レスポンスのモデルはデータベースのエンティティと分けています。",
    arch: {
      browser: ["ブラウザー", "アラビア語と英語、右から左へのレイアウトに対応"],
      front: ["Next.js フロントエンド", "React 19 と Redux。/api プロキシが実際のクライアントアドレスを引き継ぐ"],
      api: ["ASP.NET Core API", ".NET 10、JWT 認証、レート制限、バックグラウンドのクリーンアップジョブ"],
      stores: [
        ["SQL Server", "EF Core 経由で21テーブル"],
        ["Azure Blob", "商品画像"],
        ["SMTP メール", "認証コードと注文通知"],
      ],
    },
    pipeline:
      "GitHub Actions がすべてのプルリクエストをビルドし、master への push ごとに Azure App Service へデプロイします。ヘルスチェック用のエンドポイントで、Azure がデータベースに接続できるかを確認します。",
    challengesTitle: "開発中に解決した課題",
    challenges: [
      { title: "呼び出し元を見分けるレート制限", body: "ログインと新規登録は IP アドレスごとに1分間10回まで。お問い合わせ、通報、電話番号の表示はアカウントごとに10分間30回までです。その前に、Azure のフロントエンドと Next.js プロキシの背後から実際のクライアント IP を特定します。" },
      { title: "画像になりすませないアップロード", body: "受け付けるのは 5 MB までの JPG・PNG・WebP だけです。各ファイルの先頭バイトが形式と一致する必要があるため、名前を変えただけの HTML ページは拒否されます。すべてのレスポンスで、ブラウザーにコンテンツタイプを推測しないよう指示しています。" },
      { title: "本当にセッションを終わらせるログアウト", body: "各リクエストのトークンを、1回のデータベースクエリで無効化済みセッションの一覧と照合します。毎日のバックグラウンドジョブが期限切れのトークンとコードを削除し、テーブルを小さく保ちます。" },
      { title: "閲覧者を保存せずに閲覧数を数える", body: "商品や店舗ごとに、1人を1回だけ数えます。IP アドレスと訪問者 ID はキー付きハッシュ（HMAC）としてのみ保存するため、元のアドレスには戻せません。" },
      { title: "今活発な店舗が上位に来る人気順", body: "ランキングは直近30日の訪問、閲覧、電話番号の表示で計算するので、以前だけ賑わっていた店舗より今活発な店舗が上に来ます。オーナー自身のページ訪問は数えません。" },
      { title: "自動で期限が切れる販売権限", body: "管理者が1〜12か月の販売期間を付与します。期間が終わるとアカウントは購入者に戻り、商品は非表示になります。スケジュールされたジョブは必要ありません。" },
    ],
    techTitle: "使用技術",
    techHead: ["レイヤー", "技術", "用途"],
    stack: [
      ["バックエンド", "ASP.NET Core Web API、.NET 10、C#", "コントローラー、機能ごとのサービス、バックグラウンドジョブ"],
      ["データ", "SQL Server・Azure SQL、Entity Framework Core", "21テーブル、データベース作成・初期データ投入用の SQL スクリプト"],
      ["フロントエンド", "Next.js 16、React 19、Redux Toolkit、Axios", "ページ、アプリの状態、API 呼び出し"],
      ["スタイル", "Bootstrap 5、SCSS", "1つのテーマファイルで全色を設定"],
      ["認証", "無効化に対応した JWT ベアラートークン", "ログイン、ロール、確実なログアウト"],
      ["ファイル", "Azure Blob Storage", "商品画像"],
      ["メール", "SMTP 経由の MailKit", "認証コード、パスワード再設定、注文通知"],
      ["デリバリー", "GitHub Actions、Azure App Service", "プルリクエストでビルド、master でデプロイ"],
    ],
    learnedTitle: "学んだこと",
    learned: [
      "複数のロールと、誰が何をできるかの明確なルールを持つシステムの設計。",
      "ローカルのコードから、自動ビルド付きの Azure 本番環境までプロジェクトを持っていくこと。",
      "セキュリティとプライバシーを後付けせず、最初から組み込むこと。",
    ],
    liveTitle: "実際に動いているサイト",
    live: { before: "公開中のサイトは ", after: " です。" },
    privateCode: "ソースコードは非公開です。面接でアーキテクチャやコードをご説明できます。",
    footnote: "このページの数値は、プロジェクトのコードから数えたものです。",
  },
};

export default ja;
