"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  BookOpen,
  Layers,
  ChevronRight,
  Star,
  CheckCircle2,
  Bookmark,
  Sparkles,
  ArrowRight,
  PlayCircle,
  Users,
  Award,
  Search,
  Filter
} from "lucide-react";

// ── Mock Datasets with Premium Assets ──────────────────────────────────────────
const RECENT_COURSES = [
  { id: "rc-1", title: "Intro to Mutual Funds & Wealth Mechanics", tag: "Mutual Funds", diff: "Beginner", rating: 4.9, enrolled: "12k+", duration: "4.5 Hrs", image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=400&q=80" },
  { id: "rc-2", title: "Advanced Stock Market Frameworks", tag: "Equities", diff: "Intermediate", rating: 5.0, enrolled: "8k+", duration: "8 Hrs", image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=400&q=80" },
  { id: "rc-3", title: "Macro Asset Allocation Principles", tag: "Macro Economics", diff: "Advanced", rating: 4.8, enrolled: "4k+", duration: "12 Hrs", image: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=400&q=80" },
  { id: "rc-4", title: "Data Analytics within Mutual Funds", tag: "Analytics", diff: "Intermediate", rating: 4.9, enrolled: "5k+", duration: "6.5 Hrs", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80" },
];

const CATEGORIES = [
  { name: "Equity Funds", desc: "Aggressive wealth compounding engines via public equity.", icon: "📈", metric: "14 Active Modules", color: "border-brand-blue" },
  { name: "Debt Funds", desc: "Fixed-income preservation strategies & corporate bonds.", icon: "⚖️", metric: "8 Active Modules", color: "border-brand-green" },
  { name: "Hybrid Funds", desc: "Dynamic asset balancing models for risk-adjusted alpha.", icon: "🔄", metric: "10 Active Modules", color: "border-purple-200" },
  { name: "SIP Basics", desc: "Automated systematic planning & cost averaging math.", icon: "💹", metric: "6 Active Modules", color: "border-emerald-200" },
];

const VARSITY_POSTS = [
  { title: "SIP vs. Lumpsum: Math-Backed Yield Realities", readTime: "5 min read", category: "Comparison", date: "June 2026" },
  { title: "Analyzing Sectoral Mutual Fund Risk Concentrates", readTime: "8 min read", category: "Risk Analysis", date: "June 2026" },
  { title: "The Indian Debt Market Structural Shift", readTime: "6 min read", category: "Macro Strategy", date: "May 2026" },
  { title: "Tax Optimization: Maximizing Equity ELSS Yields", readTime: "4 min read", category: "Tax Planning", date: "May 2026" },
];

const MASTERCLASSES = [
  { name: "Ankita Tiwari", role: "Principal Architect", title: "Structuring High-Net-Worth SIPs", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80", firm: "Aarthik Core Research" },
  { name: "Basant Kumar", role: "Fund Strategist", title: "Alpha Generation via Mid-Cap Funds", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80", firm: "Quant Research" },
];

export default function EnhancedPremiumHome() {
  const [checklist, setChecklist] = useState([
    { id: 1, text: "Initialize active learning profile path", done: true },
    { id: 2, text: "Complete Mutual Fund Core Risk Assessment test", done: false },
    { id: 3, text: "Review allocated automated mock portfolio simulator", done: true },
    { id: 4, text: "Enroll in first expert-led Masterclass module", done: false },
    { id: 5, text: "Verify tax-saving parameters via ELSS planner", done: false },
  ]);

  const toggleChecklist = (id) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, done: !item.done } : item));
  };

  const completedCount = checklist.filter(t => t.done).length;
  const progressPercentage = Math.round((completedCount / checklist.length) * 100);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-brand-navy antialiased selection:bg-brand-green selection:text-white">
      
      {/* GLOBAL BANNER HEADER */}
      <div className="bg-brand-navy text-white text-xs py-2.5 px-4 text-center font-medium border-b border-white/10 tracking-wide">
        <span className="bg-brand-green text-brand-navy text-[10px] uppercase font-bold px-2 py-0.5 rounded-full mr-2">Live</span>
        Q3 Financial Market Review is out. Explore updated sector allocation guidelines inside Varsity.
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* ─── HERO SECTION ─── */}
        <section className="relative bg-gradient-to-br from-brand-navy via-brand-navy-light to-brand-blue text-white rounded-3xl p-8 sm:p-12 lg:p-16 mb-12 shadow-xl overflow-hidden group">
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs text-brand-green border border-white/10 font-semibold">
                <Sparkles className="w-3.5 h-3.5" /> India's Premium Financial Intelligence Engine
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none">
                Invest Smart,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-400">
                  Your Wealth
                </span> Optimized.
              </h1>
              <p className="text-slate-300 text-base sm:text-lg max-w-xl font-normal leading-relaxed">
                Move past basic, repetitive tutorials. Access production-grade investment strategies, mathematical risk analyses, and rigorous portfolio breakdowns compiled by real-world elite advisors.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <button className="bg-brand-green hover:bg-brand-green-hover text-brand-navy font-extrabold px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-brand-green/20 flex items-center gap-2 text-sm">
                  Start Learning Free <ArrowRight className="w-4 h-4" />
                </button>
                <button className="bg-white/10 hover:bg-white/15 text-white font-semibold px-6 py-3.5 rounded-xl transition-all border border-white/10 flex items-center gap-2 text-sm backdrop-blur-xs">
                  <PlayCircle className="w-4 h-4 text-brand-green" /> Watch Architecture Overview
                </button>
              </div>
            </div>

            {/* Premium Stats Visualization Dashboard */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {[
                { label: "Elite Members Enrolled", val: "50K+", icon: <Users className="text-brand-green" />, desc: "Active verification users" },
                { label: "Vetted Core Curriculums", val: "200+", icon: <BookOpen className="text-blue-400" />, desc: "Production standard guides" },
                { label: "Portfolio Alpha Met", val: "98.4%", icon: <TrendingUp className="text-emerald-400" />, desc: "Success deployment rate" },
                { label: "Aarthik Rating Average", val: "4.95★", icon: <Award className="text-amber-400" />, desc: "Audited member feedback" }
              ].map((stat, i) => (
                <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xl">{stat.icon}</span>
                    <span className="text-[10px] tracking-wider uppercase opacity-40 font-bold">Audited</span>
                  </div>
                  <h3 className="text-2xl font-black text-white tracking-tight">{stat.val}</h3>
                  <p className="text-xs font-bold text-slate-200 mt-1">{stat.label}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{stat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── MAIN APP DUAL CORTEX LAYOUT ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT CONTAINER LAYER: BROAD DRILLDOWNS (8 COLS) */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Subsection 1: Course Catalog Grid */}
            <section>
              <div className="flex justify-between items-end mb-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-brand-blue text-xs font-bold uppercase tracking-wider mb-1">
                    <Layers className="w-3.5 h-3.5" /> High Octane Curriculums
                  </div>
                  <h2 className="text-2xl font-black text-brand-navy tracking-tight">Recently Added Frameworks</h2>
                </div>
                <button className="text-xs font-bold text-brand-blue hover:text-brand-blue/80 transition-colors flex items-center gap-1">
                  See entire catalog <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {RECENT_COURSES.map((course) => (
                  <div key={course.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-premium hover:shadow-xl hover:-translate-y-0.5 transition-all flex flex-col group">
                    <div className="h-44 bg-slate-200 relative overflow-hidden">
                      <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <span className="absolute top-3 left-3 bg-brand-navy/90 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-md tracking-wide">
                        {course.tag}
                      </span>
                      <button className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-xs hover:bg-white text-slate-700 hover:text-red-500 transition-colors shadow-xs">
                        <Bookmark className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                          <span>{course.diff}</span>
                          <span>•</span>
                          <span>{course.duration}</span>
                        </div>
                        <h3 className="font-bold text-slate-900 group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug">
                          {course.title}
                        </h3>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-slate-50 text-xs">
                        <div className="flex items-center gap-1 text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-500" /> {course.rating.toFixed(1)}
                          <span className="text-slate-400 font-normal">({course.enrolled} users)</span>
                        </div>
                        <span className="font-extrabold text-brand-blue bg-brand-blue/5 px-2.5 py-1 rounded-md">Tier Content</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Subsection 2: Categories Mapping */}
            <section>
              <div className="mb-6">
                <div className="inline-flex items-center gap-1.5 text-brand-green text-xs font-bold uppercase tracking-wider mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Granular Architecture
                </div>
                <h2 className="text-2xl font-black text-brand-navy tracking-tight">Structured Mutual Fund Universes</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CATEGORIES.map((cat, i) => (
                  <div key={i} className={`bg-white border-l-4 ${cat.color} rounded-xl p-5 shadow-premium hover:shadow-md transition-all flex items-start gap-4`}>
                    <div className="text-3xl p-2.5 bg-slate-50 rounded-xl">{cat.icon}</div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-brand-navy text-sm">{cat.name}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{cat.desc}</p>
                      <p className="text-[11px] font-bold text-brand-blue pt-1">{cat.metric}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Subsection 3: Premium CTA Intermission Banner */}
            <section className="bg-gradient-to-r from-brand-blue to-brand-navy rounded-2xl p-8 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-md relative overflow-hidden">
              <div className="absolute right-0 top-0 w-32 h-32 bg-brand-green/10 rounded-full blur-2xl pointer-events-none"></div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold">Accelerate Financial Command Structure</h3>
                <p className="text-xs text-slate-300">Synchronize deployment layers alongside 50,000+ verifiable accounts globally.</p>
              </div>
              <button className="bg-brand-green hover:bg-brand-green-hover text-brand-navy font-black text-xs px-5 py-3 rounded-lg transition-all tracking-wide shrink-0 shadow-lg shadow-brand-green/15">
                Initialize Premium Pipeline
              </button>
            </section>

          </div>

          {/* RIGHT CONTAINER LAYER: METRICS & CONTEXTUAL SIDEBAR (4 COLS) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Widget A: Personal Workspace Tracker Engine */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-premium space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-black text-brand-navy text-base tracking-tight">Interactive Target Track</h3>
                  <p className="text-[11px] text-slate-400 font-medium">Logged Account Matrix</p>
                </div>
                <div className="h-2.5 w-2.5 rounded-full bg-brand-green animate-pulse"></div>
              </div>

              {/* Progress Core Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-500">Milestone Compilation Completion</span>
                  <span className="text-brand-blue">{progressPercentage}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: `${progressPercentage}%` }} 
                    className="h-full bg-gradient-to-r from-brand-blue to-brand-green rounded-full"
                  />
                </div>
              </div>

              {/* Functional Dynamic Checklist Stream */}
              <div className="space-y-3 pt-2">
                {checklist.map((item) => (
                  <div 
                    key={item.id} 
                    onClick={() => toggleChecklist(item.id)}
                    className="flex items-start gap-3 cursor-pointer group select-none"
                  >
                    <div className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border transition-all ${
                      item.done 
                        ? 'bg-brand-green border-brand-green text-brand-navy' 
                        : 'border-slate-300 bg-white group-hover:border-brand-blue'
                    }`}>
                      {item.done && <span className="text-[10px] font-black">✓</span>}
                    </div>
                    <span className={`text-xs transition-all leading-tight ${
                      item.done ? 'line-through text-slate-300' : 'text-slate-600 font-medium'
                    }`}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Widget B: Aarthik Varsity Intel Feed */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-premium space-y-4">
              <div className="flex justify-between items-baseline">
                <h3 className="font-black text-brand-navy text-base tracking-tight">Aarthik Varsity Feed</h3>
                <span className="text-[10px] uppercase font-bold text-brand-blue tracking-wider">Research Hub</span>
              </div>

              <div className="space-y-3.5">
                {VARSITY_POSTS.map((post, i) => (
                  <div key={i} className="group cursor-pointer p-2 rounded-lg hover:bg-slate-50/80 transition-colors">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-brand-green uppercase tracking-wider mb-1">
                      <span>{post.category}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-400 normal-case">{post.readTime}</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-800 group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h4>
                  </div>
                ))}
              </div>
            </div>

            {/* Widget C: Masterclasses Channels */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-premium space-y-4">
              <h3 className="font-black text-brand-navy text-base tracking-tight">Instructor Masterclasses</h3>
              
              <div className="space-y-4">
                {MASTERCLASSES.map((instructor, i) => (
                  <div key={i} className="flex items-center gap-3.5 p-1">
                    <img src={instructor.avatar} alt={instructor.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100 shrink-0" />
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-black text-slate-800 tracking-tight">{instructor.name}</span>
                        <span className="text-[9px] px-1.5 py-0.2 bg-brand-green/10 text-brand-green rounded-full font-bold uppercase">{instructor.role}</span>
                      </div>
                      <p className="text-xs text-brand-blue font-bold truncate">{instructor.title}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{instructor.firm}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}