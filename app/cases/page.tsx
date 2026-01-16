"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2 } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { cases, industries } from "@/data/cases";

export default function CasesPage() {
  const [selectedIndustry, setSelectedIndustry] = useState("すべて");

  const filteredCases =
    selectedIndustry === "すべて"
      ? cases
      : cases.filter((c) => c.industry === selectedIndustry);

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
              Case Studies
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">500社以上</span>の導入実績
            </h1>
            <p className="text-xl text-gray-400">
              さまざまな業界のお客様がAI Support Proを活用して
              カスタマーサポートの課題を解決しています
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 border-b border-white/10">
        <div className="container-custom">
          <div className="flex flex-wrap gap-3 justify-center">
            {industries.map((industry) => (
              <button
                key={industry}
                onClick={() => setSelectedIndustry(industry)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedIndustry === industry
                    ? "bg-gradient-to-r from-accent-purple to-accent-blue text-white"
                    : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                {industry}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Cases Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredCases.map((caseStudy, index) => (
              <motion.div
                key={caseStudy.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full p-8" hover={false}>
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 flex items-center justify-center text-3xl">
                      {caseStudy.logo}
                    </div>
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-accent-purple/10 text-accent-purple border border-accent-purple/20 mb-2">
                        {caseStudy.industry}
                      </span>
                      <h3 className="text-lg font-semibold text-gray-300">
                        {caseStudy.company}
                      </h3>
                    </div>
                  </div>

                  <h2 className="text-xl md:text-2xl font-bold mb-4">
                    {caseStudy.title}
                  </h2>

                  <p className="text-gray-400 mb-6">{caseStudy.description}</p>

                  {/* Results */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {caseStudy.results.map((result, i) => (
                      <div
                        key={i}
                        className="bg-dark-700/50 rounded-xl p-4 text-center"
                      >
                        <div className="text-2xl font-bold gradient-text mb-1">
                          {result.value}
                        </div>
                        <div className="text-sm text-gray-400">{result.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-white/10 pt-6">
                    <h4 className="font-semibold text-accent-purple mb-2">課題</h4>
                    <p className="text-gray-400 text-sm mb-4">{caseStudy.challenge}</p>
                    <h4 className="font-semibold text-accent-blue mb-2">解決策</h4>
                    <p className="text-gray-400 text-sm">{caseStudy.solution}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-dark-800/50">
        <div className="container-custom">
          <SectionTitle
            subtitle="Results"
            title="導入企業の平均成果"
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { value: "70%", label: "コスト削減" },
              { value: "90%", label: "応答時間短縮" },
              { value: "35%", label: "顧客満足度向上" },
              { value: "3ヶ月", label: "平均ROI達成期間" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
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
            <Building2 className="w-16 h-16 text-accent-purple mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              次の成功事例は、あなたの会社です
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              業界や規模に関わらず、AI Support Proはお客様のビジネスに
              最適なソリューションを提供します。まずはお気軽にご相談ください。
            </p>
            <Button href="/contact" size="lg">
              導入相談を予約する
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
