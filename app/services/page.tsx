"use client";

import { motion } from "framer-motion";
import { MessageSquare, Bot, BarChart3, Plug, CheckCircle, ArrowRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const services = [
  {
    id: "chatbot",
    icon: MessageSquare,
    title: "AIチャットボット",
    description: "最新の自然言語処理技術を活用した高精度なチャットボット。顧客の意図を正確に理解し、適切な回答を提供します。",
    features: [
      "自然言語理解による高精度な意図解析",
      "コンテキストを考慮した対話継続",
      "複雑な問い合わせへの段階的対応",
      "感情分析による適切なトーン調整",
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "auto-response",
    icon: Bot,
    title: "自動応答システム",
    description: "よくある問い合わせを自動で処理し、オペレーターの負担を大幅に軽減。複雑な案件のみを人間に引き継ぎます。",
    features: [
      "FAQベースの即時回答",
      "シナリオに基づく誘導対話",
      "有人オペレーターへのシームレスな引き継ぎ",
      "回答テンプレートの自動適用",
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "analytics",
    icon: BarChart3,
    title: "分析ダッシュボード",
    description: "顧客対応データをリアルタイムで可視化。トレンド分析やパフォーマンス指標から、改善点を素早く特定できます。",
    features: [
      "リアルタイム対応状況モニタリング",
      "顧客満足度スコアの追跡",
      "問い合わせカテゴリ分析",
      "AIモデルの精度レポート",
    ],
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "integration",
    icon: Plug,
    title: "連携機能",
    description: "既存のCRM、チケット管理システム、コミュニケーションツールとシームレスに連携。導入の手間を最小限に抑えます。",
    features: [
      "主要CRM（Salesforce, HubSpot等）との連携",
      "Slack, Teams, LINE等のチャット連携",
      "REST APIによるカスタム連携",
      "Webhook対応によるリアルタイム通知",
    ],
    color: "from-orange-500 to-red-500",
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="section-padding bg-dark-800/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-accent-purple/10 text-accent-purple border border-accent-purple/20 mb-4">
              Services
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">AI技術</span>で実現する
              <br />
              次世代カスタマーサポート
            </h1>
            <p className="text-xl text-gray-400">
              最先端のAI技術を活用した包括的なカスタマーサポートソリューションを提供します。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
              >
                <div className="flex-1">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">{service.title}</h2>
                  <p className="text-xl text-gray-400 mb-8">{service.description}</p>
                  <ul className="space-y-4">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-6 h-6 text-accent-purple flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex-1">
                  <Card className="p-8 bg-gradient-to-br from-dark-700 to-dark-800">
                    <div className={`w-full h-64 rounded-xl bg-gradient-to-br ${service.color} opacity-20 flex items-center justify-center`}>
                      <service.icon className="w-24 h-24 text-white opacity-50" />
                    </div>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-dark-800/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <SectionTitle
              subtitle="Get Started"
              title="サービス導入をご検討ですか？"
              description="専門スタッフがお客様のニーズに合わせた最適なプランをご提案いたします"
            />
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" size="lg">
                無料相談を予約する
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button href="/pricing" variant="secondary" size="lg">
                料金プランを見る
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
