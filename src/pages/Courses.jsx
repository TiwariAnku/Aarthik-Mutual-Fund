"use client";

import React, { useState } from "react";
import { 
  TrendingUp, 
  Layers, 
  PieChart, 
  Activity, 
  Search, 
  SlidersHorizontal, 
  Bookmark, 
  Star, 
  Clock, 
  Users, 
  ArrowUpRight,
  GraduationCap
} from "lucide-react";

// Mock Premium Course Matrix 
const COURSE_CATALOG = [
  {
    id: 1,
    title: "Intro to Mutual Funds & Wealth Mechanics",
    category: "Mutual Funds",
    tier: "Tier Content",
    level: "Beginner",
    duration: "4.5 Hrs",
    rating: 4.9,
    students: "12k+",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=80",
    badge: "Popular"
  },
  {
    id: 2,
    title: "Advanced Stock Market Frameworks",
    category: "Equities",
    tier: "Tier Content",
    level: "Intermediate",
    duration: "8 Hrs",
    rating: 5.0,
    students: "8k+",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=600&q=80",
    badge: "High Octane"
  },
  {
    id: 3,
    title: "Systemic SIP & Dividend Growth Algorithms",
    category: "SIP Basics",
    tier: "Premium Shell",
    level: "Beginner",
    duration: "6 Hrs",
    rating: 4.8,
    students: "15k+",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    badge: "Trending"
  },
  {
    id: 4,
    title: "Tax Optimization Hub & Debt Instruments",
    category: "Debt Funds",
    tier: "Tier Content",
    level: "Advanced",
    duration: "10 Hrs",
    rating: 4.9,
    students: "5k+",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80",
    badge: "Elite"
  },
  {
    id: 5,
    title: "Hybrid Allocation & Risk Mitigation Matrix",
    category: "Hybrid Funds",
    tier: "Tier Content",
    level: "Intermediate",
    duration: "7.5 Hrs",
    rating: 5.0,
    students: "9k+",
    image: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=600&q=80",
    badge: "New Execution"
  },
  {
    id: 6,
    title: "Macroeconomic Parameters & Market Yield Realities",
    category: "Macro Economics",
    tier: "Premium Shell",
    level: "Advanced",
    duration: "12 Hrs",
    rating: 4.7,
    students: "6k+",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=80",
    badge: "Deep Dive"
  }
];

const CATEGORIES = ["All Frameworks", "Mutual Funds", "Equities", "Hybrid Funds", "Debt Funds", "SIP Basics"];

export default function Courses() {
  const [selectedCategory, setSelectedCategory] = useState("All Frameworks");
  const [searchQuery, setSearchQuery] = useState("");
  const [savedCourses, setSavedCourses] = useState([]);

  const toggleBookmark = (id) => {
    setSavedCourses(prev => 
      prev.includes(id) ? prev.filter(cId => cId !== id) : [...prev, id]
    );
  };

  // Filter Algorithm Logic
  const filteredCourses = COURSE_CATALOG.filter(course => {
    const matchesCategory = selectedCategory === "All Frameworks" || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-[#03070c] min-h-screen text-slate-100 selection:bg-brand-green selection:text-brand-navy pb-24">
      
      {/* ─── HERO BRAND CURRICULUM BANNER ─── */}
      <div className="relative overflow-hidden border-b border-white/5 bg-gradient-to-b from-brand-navy-dark via-brand-navy to-[#03070c] pt-12 pb-16">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-brand-blue/10 to-brand-green/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-full px-3.5 py-1.5 w-fit mb-6 backdrop-blur-md">
            <TrendingUp className="w-3.5 h-3.5 text-brand-green animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-brand-green uppercase">High Octane Curriculums</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white max-w-3xl leading-[1.15]">
            Explore Advanced Financial <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-400">Frameworks</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-xl mt-4 leading-relaxed">
            Deconstruct algorithmic asset classes, dynamic risk models, and audit-ready execution vectors designed by financial experts.
          </p>
        </div>
      </div>

      {/* ─── DYNAMIC CONTROL HUB & DISCOVERY BAR ─── */}
      <div className="sticky top-16 z-40 bg-[#03070c]/80 backdrop-blur-md border-b border-white/5 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          
          {/* Custom Category Segment Control */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-bold tracking-wide px-4 py-2.5 rounded-xl transition-all duration-200 shrink-0 border ${
                  selectedCategory === cat
                    ? "bg-brand-green text-brand-navy border-brand-green font-extrabold shadow-lg shadow-brand-green/10"
                    : "bg-white/5 text-slate-400 border-white/5 hover:text-white hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Quick Search Filtering Component */}
          <div className="w-full lg:max-w-xs flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 gap-3 focus-within:border-brand-green/40 transition-all">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter catalog matrix..."
              className="bg-transparent border-none outline-none text-white text-xs w-full placeholder:text-slate-500"
            />
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          </div>

        </div>
      </div>

      {/* ─── PRIMARY CATALOG STRUCTURE MODULE ─── */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {filteredCourses.map((course) => (
            <div 
              key={course.id} 
              className="group bg-[#0b1524]/40 border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 hover:bg-[#0b1524]/70 transition-all duration-300 flex flex-col shadow-xl relative"
            >
              {/* Image Frame with Micro Badges */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900 border-b border-white/5">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                />
                
                {/* Float Category Pill */}
                <span className="absolute top-4 left-4 bg-brand-navy/80 text-brand-green text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md border border-white/10 backdrop-blur-sm">
                  {course.category}
                </span>

                {/* Float Interactive Bookmark */}
                <button 
                  onClick={() => toggleBookmark(course.id)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-brand-navy/80 border border-white/10 backdrop-blur-sm flex items-center justify-center text-slate-400 hover:text-white transition-all"
                >
                  <Bookmark className={`w-3.5 h-3.5 ${savedCourses.includes(course.id) ? "fill-brand-green text-brand-green" : ""}`} />
                </button>
              </div>

              {/* Component Info Shell Payload */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Meta Details Row */}
                  <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-500 mb-3">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-brand-green" /> {course.duration}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-700" />
                    <span>{course.level}</span>
                  </div>

                  {/* Course Strategic Header */}
                  <h3 className="text-white font-bold text-base md:text-lg leading-snug group-hover:text-brand-green transition-colors duration-200">
                    {course.title}
                  </h3>
                </div>

                {/* Foot Metrics Layout Block */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span className="text-xs font-bold text-slate-200">{course.rating.toFixed(1)}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
                      <Users className="w-3.5 h-3.5" />
                      <span>{course.students}</span>
                    </div>
                  </div>

                  {/* Tier Action Anchor CTA */}
                  <span className="text-slate-400 text-[11px] font-bold tracking-wide uppercase px-2.5 py-1 bg-white/5 rounded-md group-hover:bg-brand-green group-hover:text-brand-navy transition-all duration-300 flex items-center gap-1">
                    {course.tier} <ArrowUpRight className="w-3 h-3 opacity-60" />
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* Fallback Empty Resolution Stream */}
          {filteredCourses.length === 0 && (
            <div className="col-span-full py-16 text-center border border-dashed border-white/10 rounded-2xl bg-white/5">
              <GraduationCap className="w-10 h-10 text-slate-600 mx-auto mb-3" />
              <p className="text-sm font-bold text-slate-400">No structured matrix matched your filtering vectors.</p>
              <button 
                onClick={() => { setSelectedCategory("All Frameworks"); setSearchQuery(""); }}
                className="mt-3 text-xs font-bold text-brand-green underline hover:text-white"
              >
                Reset System Query
              </button>
            </div>
          )}

        </div>
      </main>

    </div>
  );
}