"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Calendar, User, BookOpen } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data";

export function Blog() {
  return (
    <section className="py-24 bg-slate-50/60 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-slate-200/80 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-primary/5 border border-primary/10 text-primary text-xs font-mono uppercase tracking-wider mb-4">
              <BookOpen className="w-3.5 h-3.5 text-gold" />
              <span>Analyses & Guides</span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-primary tracking-tight mb-3">
              Le magazine immobilier
            </h2>
            <p className="text-slate-600 text-base font-light leading-relaxed">
              Décryptages du marché, conseils juridiques et guides pratiques pour réussir vos projets d'investissement au Bénin.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:block pb-1"
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-3 text-sm font-medium text-primary hover:text-gold transition-colors group"
            >
              <span className="border-b border-primary/20 group-hover:border-gold transition-colors pb-0.5">
                Explorer tous les articles
              </span>
              <div className="p-2 rounded-full border border-slate-200 group-hover:border-gold/40 group-hover:bg-gold/5 transition-all">
                <ArrowUpRight className="w-4 h-4 text-primary group-hover:text-gold transition-colors" />
              </div>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group flex flex-col h-full bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:border-gold/40 hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary/90 backdrop-blur-md text-white px-3 py-1 rounded-md text-[11px] font-mono tracking-wider uppercase border border-white/10">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-center gap-4 text-xs font-mono text-slate-400 mb-3">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gold" />
                        {post.date}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="flex items-center gap-1.5 truncate">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        {post.author}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-primary mb-3 leading-snug group-hover:text-gold transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-relaxed font-light line-clamp-3 mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-primary group-hover:text-gold transition-colors">
                    <span>Lire l'article</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center gap-2 w-full bg-primary text-white px-6 py-3.5 rounded-xl text-sm font-medium"
          >
            Explorer tous les articles
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}