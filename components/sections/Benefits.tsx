"use client";

import { motion } from "framer-motion";
import { TrendingUp, Clock, Users, DollarSign } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

const benefits = [
  {
    icon: Clock,
    title: "24時間365日対応",
    description: "AIが休みなく顧客対応を行うため、営業時間外や休日の問い合わせにも即座に対応可能。顧客の待ち時間を大幅に削減します。",
    stat: "90%",
    statLabel: "問い合わせ対応時間削減",
  },
  {
    icon: DollarSign,
    title: "運用コスト削減",
    description: "人件費を大幅に削減しながら、サポート品質を維持・向上。投資対効果の高いソリューションです。",
    stat: "70%",
    statLabel: "コスト削減実績",
  },
  {
    icon: Users,
    title: "顧客満足度向上",
    description: "迅速で正確な対応により、顧客満足度が向上。リピーター獲得とブランド価値向上に貢献します。",
    stat: "40%",
    statLabel: "顧客満足度向上",
  },
  {
    icon: TrendingUp,
    title: "スケーラビリティ",
    description: "問い合わせ件数の増減に柔軟に対応。繁忙期でも安定したサポート品質を維持できます。",
    stat: "10x",
    statLabel: "対応能力向上",
  },
];

export default function Benefits() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionTitle
          subtitle="Benefits"
          title="導入で得られるメリット"
          description="AI Support Proの導入により、ビジネスに大きな変革をもたらします"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl p-8 flex flex-col md:flex-row gap-6"
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{benefit.description}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold gradient-text">{benefit.stat}</span>
                  <span className="text-gray-600 dark:text-gray-400">{benefit.statLabel}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
