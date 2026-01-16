import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, User, ArrowLeft, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blog";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="section-padding bg-dark-800/50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              ブログ一覧に戻る
            </Link>

            <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-accent-purple/10 text-accent-purple border border-accent-purple/20 mb-4">
              {post.category}
            </span>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-gray-400">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{post.readTime}で読める</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="glass rounded-2xl p-8 md:p-12">
              <div className="prose prose-invert prose-lg max-w-none">
                {post.content.split("\n").map((paragraph, index) => {
                  if (paragraph.startsWith("## ")) {
                    return (
                      <h2 key={index} className="text-2xl font-bold mt-8 mb-4 text-white">
                        {paragraph.replace("## ", "")}
                      </h2>
                    );
                  }
                  if (paragraph.startsWith("- ")) {
                    return (
                      <li key={index} className="text-gray-300 ml-4">
                        {paragraph.replace("- ", "")}
                      </li>
                    );
                  }
                  if (paragraph.trim()) {
                    return (
                      <p key={index} className="text-gray-300 mb-4 leading-relaxed">
                        {paragraph}
                      </p>
                    );
                  }
                  return null;
                })}
              </div>
            </div>

            {/* Share */}
            <div className="mt-12 p-6 glass rounded-2xl">
              <h3 className="font-semibold mb-4">この記事をシェア</h3>
              <div className="flex gap-4">
                <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  Twitter
                </button>
                <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  Facebook
                </button>
                <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  LinkedIn
                </button>
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              {prevPost && (
                <Link
                  href={`/blog/${prevPost.slug}`}
                  className="glass rounded-2xl p-6 hover:bg-white/5 transition-colors group"
                >
                  <div className="flex items-center gap-2 text-gray-400 mb-2">
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm">前の記事</span>
                  </div>
                  <h4 className="font-semibold group-hover:text-accent-purple transition-colors">
                    {prevPost.title}
                  </h4>
                </Link>
              )}
              {nextPost && (
                <Link
                  href={`/blog/${nextPost.slug}`}
                  className="glass rounded-2xl p-6 hover:bg-white/5 transition-colors group md:text-right md:ml-auto"
                >
                  <div className="flex items-center gap-2 text-gray-400 mb-2 md:justify-end">
                    <span className="text-sm">次の記事</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                  <h4 className="font-semibold group-hover:text-accent-purple transition-colors">
                    {nextPost.title}
                  </h4>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-dark-800/50">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">
              AIカスタマーサポートの導入を検討していますか？
            </h2>
            <p className="text-gray-400 mb-8">
              14日間の無料トライアルで、AI Support Proの効果を実感してください
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-accent-purple to-accent-blue text-white font-medium hover:opacity-90 transition-opacity"
            >
              無料で相談する
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
