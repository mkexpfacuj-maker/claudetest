export const pricingPlans = [
  {
    name: "スターター",
    description: "小規模チームや導入検証に最適",
    price: "¥29,800",
    period: "/月",
    popular: false,
    features: [
      "月間1,000件まで対応",
      "基本AIチャットボット",
      "メールサポート",
      "基本分析ダッシュボード",
      "1チャネル連携",
    ],
    notIncluded: [
      "カスタムAIトレーニング",
      "専任サポート担当",
      "SLA保証",
    ],
  },
  {
    name: "ビジネス",
    description: "成長企業に最適な充実プラン",
    price: "¥98,000",
    period: "/月",
    popular: true,
    features: [
      "月間10,000件まで対応",
      "高度なAIチャットボット",
      "優先メール・チャットサポート",
      "高度な分析ダッシュボード",
      "5チャネル連携",
      "カスタムAIトレーニング",
      "月次レビューミーティング",
    ],
    notIncluded: [
      "専任サポート担当",
      "24時間電話サポート",
    ],
  },
  {
    name: "エンタープライズ",
    description: "大規模運用向けフルカスタマイズ",
    price: "お問い合わせ",
    period: "",
    popular: false,
    features: [
      "無制限の対応件数",
      "最先端AIモデル",
      "24時間電話サポート",
      "カスタムダッシュボード",
      "無制限チャネル連携",
      "専用AIトレーニング",
      "専任サポート担当",
      "SLA 99.9%保証",
      "オンプレミス対応",
    ],
    notIncluded: [],
  },
];

export const comparisonFeatures = [
  {
    category: "基本機能",
    features: [
      { name: "月間対応件数", starter: "1,000件", business: "10,000件", enterprise: "無制限" },
      { name: "AIチャットボット", starter: "基本", business: "高度", enterprise: "最先端" },
      { name: "自動応答精度", starter: "90%", business: "95%", enterprise: "99%" },
      { name: "多言語対応", starter: "2言語", business: "10言語", enterprise: "50言語以上" },
    ],
  },
  {
    category: "分析・レポート",
    features: [
      { name: "ダッシュボード", starter: "基本", business: "高度", enterprise: "カスタム" },
      { name: "レポート出力", starter: "月次", business: "週次", enterprise: "リアルタイム" },
      { name: "データ保持期間", starter: "3ヶ月", business: "1年", enterprise: "無制限" },
    ],
  },
  {
    category: "サポート",
    features: [
      { name: "メールサポート", starter: "○", business: "○", enterprise: "○" },
      { name: "チャットサポート", starter: "×", business: "○", enterprise: "○" },
      { name: "電話サポート", starter: "×", business: "×", enterprise: "24時間" },
      { name: "専任担当者", starter: "×", business: "×", enterprise: "○" },
    ],
  },
];
