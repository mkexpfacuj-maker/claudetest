"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const contactInfo = [
  {
    icon: Mail,
    title: "メール",
    value: "info@aisupportpro.jp",
    description: "24時間受付、1営業日以内に返信",
  },
  {
    icon: Phone,
    title: "電話",
    value: "03-1234-5678",
    description: "平日 9:00-18:00",
  },
  {
    icon: MapPin,
    title: "所在地",
    value: "東京都渋谷区神宮前1-2-3",
    description: "AIビル10F",
  },
];

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    email: "",
    phone: "",
    inquiry: "導入相談",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 実際のフォーム送信処理はここに実装
    setIsSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
              Contact
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">お問い合わせ</span>
            </h1>
            <p className="text-xl text-gray-400">
              導入のご相談、お見積り、その他ご質問など、
              お気軽にお問い合わせください。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{info.title}</h3>
                        <p className="text-white font-medium">{info.value}</p>
                        <p className="text-sm text-gray-400">{info.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="font-semibold mb-4">営業時間</h3>
                <div className="space-y-2 text-gray-400">
                  <p>平日: 9:00 - 18:00</p>
                  <p>土日祝: 休業</p>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                  ※メールでのお問い合わせは24時間受け付けております
                </p>
              </motion.div>
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <Card className="p-8 md:p-10" hover={false}>
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold mb-4">
                      お問い合わせありがとうございます
                    </h2>
                    <p className="text-gray-400 mb-8">
                      内容を確認の上、担当者より1営業日以内にご連絡いたします。
                    </p>
                    <Button onClick={() => setIsSubmitted(false)} variant="secondary">
                      新しいお問い合わせを送る
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold mb-6">お問い合わせフォーム</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            会社名 <span className="text-accent-purple">*</span>
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg bg-dark-700 border border-white/10 focus:border-accent-purple focus:outline-none focus:ring-1 focus:ring-accent-purple transition-colors"
                            placeholder="株式会社○○"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            お名前 <span className="text-accent-purple">*</span>
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg bg-dark-700 border border-white/10 focus:border-accent-purple focus:outline-none focus:ring-1 focus:ring-accent-purple transition-colors"
                            placeholder="山田 太郎"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            メールアドレス <span className="text-accent-purple">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg bg-dark-700 border border-white/10 focus:border-accent-purple focus:outline-none focus:ring-1 focus:ring-accent-purple transition-colors"
                            placeholder="example@company.com"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            電話番号
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg bg-dark-700 border border-white/10 focus:border-accent-purple focus:outline-none focus:ring-1 focus:ring-accent-purple transition-colors"
                            placeholder="03-1234-5678"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          お問い合わせ種別 <span className="text-accent-purple">*</span>
                        </label>
                        <select
                          name="inquiry"
                          value={formData.inquiry}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg bg-dark-700 border border-white/10 focus:border-accent-purple focus:outline-none focus:ring-1 focus:ring-accent-purple transition-colors"
                        >
                          <option value="導入相談">導入相談</option>
                          <option value="お見積り">お見積り</option>
                          <option value="デモ依頼">デモ依頼</option>
                          <option value="技術的な質問">技術的な質問</option>
                          <option value="パートナーシップ">パートナーシップ</option>
                          <option value="その他">その他</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          お問い合わせ内容 <span className="text-accent-purple">*</span>
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={5}
                          className="w-full px-4 py-3 rounded-lg bg-dark-700 border border-white/10 focus:border-accent-purple focus:outline-none focus:ring-1 focus:ring-accent-purple transition-colors resize-none"
                          placeholder="お問い合わせ内容をご記入ください"
                        />
                      </div>

                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          id="privacy"
                          required
                          className="mt-1 w-4 h-4 rounded border-white/20 bg-dark-700 text-accent-purple focus:ring-accent-purple"
                        />
                        <label htmlFor="privacy" className="text-sm text-gray-400">
                          <a href="/privacy" className="text-accent-purple hover:underline">
                            プライバシーポリシー
                          </a>
                          に同意します
                        </label>
                      </div>

                      <Button type="submit" className="w-full" size="lg">
                        送信する
                        <Send className="ml-2 w-5 h-5" />
                      </Button>
                    </form>
                  </>
                )}
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
