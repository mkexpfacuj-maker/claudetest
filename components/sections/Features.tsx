"use client";

import { motion } from "framer-motion";
import { MessageSquare, Brain, BarChart3, Zap, Shield, Globe } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionTitle from "@/components/ui/SectionTitle";

const features = [
  {
    icon: MessageSquare,
    title: "AIチャットボット",
    description: "自然言語処理技術を活用した高精度なチャットボットが、顧客の問い合わせに24時間対応します。",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Brain,
    title: "機械学習による最適化",
    description: "対話データを学習し続けることで、応答精度と顧客満足度を継続的に向上させます。",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: BarChart3,
    title: "リアルタイム分析",
    description: "顧客対応データをリアルタイムで可視化。インサイトに基づいた改善が可能です。",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Zap,
    title: "即時導入",
    description: "既存システムとの連携が容易で、最短1週間での導入が可能。スピーディにスタートできます。",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Shield,
    title: "セキュリティ",
    description: "エンタープライズグレードのセキュリティで、お客様のデータを安全に保護します。",
    color: "from-red-500 to-pink-500",
  },
  {
    icon: Globe,
    title: "多言語対応",
    description: "日本語はもちろん、英語・中国語など50以上の言語に対応。グローバル展開をサポートします。",
    color: "from-indigo-500 to-purple-500",
  },
];

export default function Features() {
  return (
    <section className="section-padding bg-gray-50 dark:bg-dark-800/50">
      <div className="container-custom">
        <SectionTitle
          subtitle="Features"
          title="充実の機能で業務を効率化"
          description="AIカスタマーサポートに必要なすべての機能を一つのプラットフォームで提供します"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
