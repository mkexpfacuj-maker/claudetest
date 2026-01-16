"use client";

import { motion } from "framer-motion";
import { Target, Eye, Heart, Users, Award, Globe, ArrowRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const values = [
  {
    icon: Target,
    title: "顧客第一",
    description: "お客様の成功が私たちの成功です。常にお客様の視点に立ち、最高のソリューションを提供します。",
  },
  {
    icon: Eye,
    title: "革新への挑戦",
    description: "AI技術の最前線で常に挑戦し続けます。既存の枠にとらわれず、新しい価値を創造します。",
  },
  {
    icon: Heart,
    title: "誠実さ",
    description: "透明性のあるコミュニケーションと誠実な対応を心がけ、長期的な信頼関係を築きます。",
  },
];

const team = [
  {
    name: "山田 太郎",
    role: "代表取締役CEO",
    bio: "大手IT企業でAI事業を統括。10年以上のAI開発経験を持つ。",
  },
  {
    name: "佐藤 花子",
    role: "取締役CTO",
    bio: "東京大学大学院で自然言語処理を研究。複数のAIスタートアップでCTOを歴任。",
  },
  {
    name: "鈴木 一郎",
    role: "取締役COO",
    bio: "外資系コンサルティングファーム出身。事業戦略とオペレーション最適化のスペシャリスト。",
  },
  {
    name: "田中 美咲",
    role: "VP of Engineering",
    bio: "大手クラウドサービス企業でエンジニアリングマネージャーを経験。スケーラブルなシステム構築のエキスパート。",
  },
];

const milestones = [
  { year: "2019", event: "会社設立" },
  { year: "2020", event: "シードラウンド調達、製品β版リリース" },
  { year: "2021", event: "正式版リリース、導入企業100社突破" },
  { year: "2022", event: "シリーズA調達、多言語対応開始" },
  { year: "2023", event: "導入企業500社突破、海外展開開始" },
  { year: "2024", event: "シリーズB調達、新AIモデル発表" },
];

const companyInfo = [
  { label: "会社名", value: "AI Support Pro株式会社" },
  { label: "設立", value: "2019年4月" },
  { label: "資本金", value: "10億円" },
  { label: "従業員数", value: "120名" },
  { label: "所在地", value: "東京都渋谷区神宮前1-2-3 AIビル10F" },
  { label: "事業内容", value: "AIカスタマーサポートソリューションの開発・提供" },
];

export default function AboutPage() {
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
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">AI</span>で、
              <br />
              人とビジネスをつなぐ
            </h1>
            <p className="text-xl text-gray-400">
              私たちは、最先端のAI技術を通じて、
              企業と顧客のコミュニケーションを革新します。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 md:p-12"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">ミッション</h2>
              <p className="text-xl text-gray-300 leading-relaxed">
                AIの力で、すべての企業が世界クラスのカスタマーサポートを
                提供できる世界を実現する
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 md:p-12"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">ビジョン</h2>
              <p className="text-xl text-gray-300 leading-relaxed">
                2030年までに、世界中の10万社以上の企業に
                AIカスタマーサポートを提供し、業界のスタンダードとなる
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-dark-800/50">
        <div className="container-custom">
          <SectionTitle
            subtitle="Values"
            title="私たちの価値観"
            description="すべての意思決定と行動の指針となる3つのコアバリュー"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full text-center p-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                  <p className="text-gray-400">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle
            subtitle="Team"
            title="経営チーム"
            description="各分野のエキスパートが集結したリーダーシップチーム"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full text-center p-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 flex items-center justify-center mx-auto mb-4">
                    <Users className="w-12 h-12 text-accent-purple" />
                  </div>
                  <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                  <p className="text-accent-purple text-sm mb-3">{member.role}</p>
                  <p className="text-gray-400 text-sm">{member.bio}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-dark-800/50">
        <div className="container-custom">
          <SectionTitle
            subtitle="History"
            title="沿革"
            description="創業からの歩み"
          />

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="w-20 flex-shrink-0 text-right">
                  <span className="text-xl font-bold gradient-text">
                    {milestone.year}
                  </span>
                </div>
                <div className="relative flex-1 pb-8 border-l-2 border-accent-purple/30 pl-6">
                  <div className="absolute left-0 top-1 w-3 h-3 rounded-full bg-accent-purple -translate-x-[7px]" />
                  <p className="text-gray-300">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle
            subtitle="Company"
            title="会社情報"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 max-w-3xl mx-auto"
          >
            <dl className="space-y-6">
              {companyInfo.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-8 pb-6 border-b border-white/10 last:border-0 last:pb-0"
                >
                  <dt className="w-32 flex-shrink-0 font-medium text-accent-purple">
                    {item.label}
                  </dt>
                  <dd className="text-gray-300">{item.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              私たちと一緒に未来を創りませんか？
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              採用情報やパートナーシップについてもお気軽にお問い合わせください
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" size="lg">
                お問い合わせ
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button href="/careers" variant="secondary" size="lg">
                採用情報を見る
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
