"use client";

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Search, Clock, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

const VARSITY_POSTS = [
  {
    id: 1,
    tag: "COMPARISON",
    readTime: "5 min read",
    title: "SIP vs. Lumpsum: Math-Backed Yield Realities",
    description: "An algorithmic breakdown of dollar-cost averaging under volatile market regimes versus strategic capital infusion deployment cycles.",
    date: "June 2026",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    tag: "TAX STRATEGY",
    readTime: "7 min read",
    title: "Top 5 Mutual Funds of 2026 for ELSS Optimization",
    description: "Auditing index-linked equity savings schemes that structurally minimize tax liabilities while maintaining high target tracking indicators.",
    date: "May 2026",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    tag: "RISK ANALYSIS",
    readTime: "4 min read",
    title: "Deconstructing Alpha and Beta in Hybrid Matrix Systems",
    description: "How modern portfolio management protocols manipulate volatility parameters to secure consistent gains relative to index baselines.",
    date: "May 2026",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=80"
  }
];

export default function Varsity() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="bg-[#03070c] min-h-screen text-slate-100 pb-24">
      {/* ─── HEADER HERO HERO SECTION ─── */}
      <div className="border-b border-white/5 bg-gradient-to-b from-brand-navy-dark to-[#03070c] py-16 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
          <div className="absolute right-10 top-5 w-72 h-72 bg-brand-green/5 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 bg-brand-green/10 border border-brand-green/20 px-3 py-1 rounded-full text-brand-green text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Research Knowledge Base
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white">
            Aarthik <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-400">Varsity</span> Feed
          </h1>
          <p className="text-slate-400 text-sm max-w-xl mx-auto mt-4 leading-relaxed">
            Unbiased deep dives, quantitative finance research models, and systemic analyses of asset trajectories.
          </p>

          {/* Core Varsity Search Field */}
          <div className="max-w-md mx-auto mt-8 flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-3 gap-3 focus-within:border-brand-green/40 transition-all">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search financial analysis parameters..."
              className="bg-transparent border-none outline-none text-white text-sm w-full placeholder:text-slate-500"
            />
          </div>
        </div>
      </div>

      {/* ─── RESEARCH ARTICLES STREAM GRID ─── */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-8">
          <h2 className="text-lg font-extrabold tracking-tight text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-brand-green" /> Latest Research Publications
          </h2>
          <span className="text-xs font-semibold text-slate-500">Showing {VARSITY_POSTS.length} Documents</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {VARSITY_POSTS.filter(post => post.title.toLowerCase().includes(searchTerm.toLowerCase())).map((post) => (
            <article 
              key={post.id} 
              className="group bg-[#0b1524]/40 border border-white/5 rounded-2xl overflow-hidden hover:bg-[#0b1524]/70 hover:border-white/10 transition-all duration-300 flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-900 border-b border-white/5 relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-75 group-hover:opacity-90"
                />
                <div className="absolute top-4 left-4 bg-brand-navy-dark/90 border border-white/10 px-2.5 py-1 rounded text-[10px] font-black tracking-wider text-brand-green">
                  {post.tag}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-slate-500 text-[11px] font-semibold">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-brand-green/70" /> {post.readTime}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-white font-bold text-base md:text-lg leading-snug group-hover:text-brand-green transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed line-clamp-3 font-medium">
                    {post.description}
                  </p>
                </div>

                <div className="pt-2">
                  <button className="text-xs font-bold text-slate-300 group-hover:text-brand-green flex items-center gap-1 transition-colors">
                    Read Report <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}