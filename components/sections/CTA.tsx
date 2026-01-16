"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";

export default function CTA() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 border border-gray-200 dark:border-white/10 p-12 md:p-16"
        >
          {/* Background Effects */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent-purple/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-blue/20 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-white/20 mb-6"
            >
              <Sparkles className="w-4 h-4 text-accent-purple" />
              <span className="text-sm">無料トライアル実施中</span>
            </motion.div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              今すぐ始めましょう
            </h2>

            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              14日間の無料トライアルで、AI Support Proの効果を実感してください。
              <br className="hidden md:block" />
              導入に関するご相談も、専門スタッフが丁寧にサポートいたします。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" size="lg">
                無料トライアルを始める
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button href="/pricing" variant="secondary" size="lg">
                料金プランを見る
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
