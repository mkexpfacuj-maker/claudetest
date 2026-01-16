"use client";

import { motion } from "framer-motion";
import { Check, X, ArrowRight, Sparkles } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import { pricingPlans, comparisonFeatures } from "@/data/pricing";

export default function PricingPage() {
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
              Pricing
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">シンプル</span>で透明な料金体系
            </h1>
            <p className="text-xl text-gray-400">
              ビジネス規模に合わせて最適なプランをお選びいただけます。
              すべてのプランに14日間の無料トライアルが含まれています。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative rounded-2xl p-8 ${
                  plan.popular
                    ? "bg-gradient-to-b from-accent-purple/20 to-accent-blue/20 border-2 border-accent-purple"
                    : "glass"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-accent-purple to-accent-blue text-white">
                      <Sparkles className="w-4 h-4" />
                      人気No.1
                    </span>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-400 mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl md:text-5xl font-bold gradient-text">
                      {plan.price}
                    </span>
                    <span className="text-gray-400">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-accent-purple flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                  {plan.notIncluded.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 opacity-50">
                      <X className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-500">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  href="/contact"
                  variant={plan.popular ? "primary" : "secondary"}
                  className="w-full"
                >
                  {plan.price === "お問い合わせ" ? "お問い合わせ" : "無料で始める"}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-padding bg-dark-800/50">
        <div className="container-custom">
          <SectionTitle
            subtitle="Comparison"
            title="プラン比較表"
            description="各プランの詳細な機能比較"
          />

          <div className="max-w-5xl mx-auto overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-4">機能</th>
                  <th className="text-center py-4 px-4">スターター</th>
                  <th className="text-center py-4 px-4">
                    <span className="gradient-text">ビジネス</span>
                  </th>
                  <th className="text-center py-4 px-4">エンタープライズ</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((category) => (
                  <>
                    <tr key={category.category} className="bg-dark-700/50">
                      <td
                        colSpan={4}
                        className="py-3 px-4 font-semibold text-accent-purple"
                      >
                        {category.category}
                      </td>
                    </tr>
                    {category.features.map((feature, index) => (
                      <motion.tr
                        key={feature.name}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b border-white/5"
                      >
                        <td className="py-4 px-4 text-gray-300">{feature.name}</td>
                        <td className="text-center py-4 px-4 text-gray-400">
                          {feature.starter === "○" ? (
                            <Check className="w-5 h-5 text-accent-purple mx-auto" />
                          ) : feature.starter === "×" ? (
                            <X className="w-5 h-5 text-gray-600 mx-auto" />
                          ) : (
                            feature.starter
                          )}
                        </td>
                        <td className="text-center py-4 px-4 text-white font-medium">
                          {feature.business === "○" ? (
                            <Check className="w-5 h-5 text-accent-purple mx-auto" />
                          ) : feature.business === "×" ? (
                            <X className="w-5 h-5 text-gray-600 mx-auto" />
                          ) : (
                            feature.business
                          )}
                        </td>
                        <td className="text-center py-4 px-4 text-gray-400">
                          {feature.enterprise === "○" ? (
                            <Check className="w-5 h-5 text-accent-purple mx-auto" />
                          ) : feature.enterprise === "×" ? (
                            <X className="w-5 h-5 text-gray-600 mx-auto" />
                          ) : (
                            feature.enterprise
                          )}
                        </td>
                      </motion.tr>
                    ))}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              どのプランが最適かわからない場合は
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              専門スタッフがお客様のビジネス規模や要件をヒアリングし、
              最適なプランをご提案いたします。お気軽にご相談ください。
            </p>
            <Button href="/contact" size="lg">
              無料相談を予約する
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
