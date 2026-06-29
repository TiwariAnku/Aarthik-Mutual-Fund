"use client";

import React, { useState } from "react";
import { Activity, ShieldCheck, PlayCircle, Star, Clock, CheckCircle2, Award, Download, Lock, X } from "lucide-react";

export default function MyLearning() {
  const [checklist, setChecklist] = useState([
    { id: 1, label: "Initialize active learning profile path", done: true },
    { id: 2, label: "Complete Mutual Fund Core Risk Assessment test", done: false },
    { id: 3, label: "Review allocated automated mock portfolio simulator", done: true },
    { id: 4, label: "Enroll in first expert-led Masterclass module", done: false },
    { id: 5, label: "Verify tax-saving parameters via ELSS planner", done: false },
  ]);

  // State to track which certificate is being viewed in the locked popup modal
  const [selectedCert, setSelectedCert] = useState(null);

  // Mock Certificates State
  const [certificates] = useState([
    {
      id: "CERT-MF-2026",
      title: "Advanced Mutual Fund Tax Mechanics",
      issuedDate: "May 14, 2026",
      status: "Locked",
    },
    {
      id: "CERT-EQ-2026",
      title: "Equity Valuation & Risk Modeling Core",
      issuedDate: "Feb 28, 2026",
      status: "Locked",
    },
  ]);

  const toggleCheck = (id) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, done: !item.done } : item));
  };

  // Compute live progress percentage dynamically
  const completedCount = checklist.filter(t => t.done).length;
  const progressPercent = Math.round((completedCount / checklist.length) * 100);

  return (
    <div className="bg-[#03070c] min-h-screen text-slate-100 pb-24 relative">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        
        {/* Top Layout Grid Splitter */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* ─── LEFT COLUMN: RECENT ENROLLMENT STATUS ─── */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-white tracking-tight">Active Enrollment Tracks</h1>
                <p className="text-slate-400 text-xs mt-1">Pick up directly where your terminal profile session concluded.</p>
              </div>

              {/* Glass Course Progress Card */}
              <div className="bg-[#0b1524]/40 border border-white/5 rounded-2xl p-6 hover:bg-[#0b1524]/60 transition-all flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-48 aspect-[16/10] md:aspect-square rounded-xl overflow-hidden bg-slate-900 shrink-0 relative border border-white/5">
                  <img 
                    src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=400&q=80" 
                    alt="Current track"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <PlayCircle className="w-10 h-10 text-emerald-400 drop-shadow-lg cursor-pointer hover:scale-110 transition-transform" />
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-between py-1">
                  <div className="space-y-2">
                    <span className="text-[10px] font-black uppercase text-emerald-400 tracking-widest px-2 py-0.5 bg-emerald-400/10 rounded border border-emerald-400/20">
                      In Progress
                    </span>
                    <h2 className="text-white font-extrabold text-lg leading-snug">
                      Intro to Mutual Funds & Wealth Mechanics
                    </h2>
                    <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-emerald-400" /> 1.5 / 4.5 Hrs</span>
                      <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> 4.9 Rating</span>
                    </div>
                  </div>

                  {/* Micro Linear Level Tracker */}
                  <div className="mt-4 space-y-1.5">
                    <div className="flex justify-between text-[11px] font-bold text-slate-400">
                      <span>Course Sub-Module Progression</span>
                      <span className="text-emerald-400">33% Complete</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-400 rounded-full transition-all duration-500" style={{ width: "33%" }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ─── CERTIFICATES ROW ─── */}
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                  <Award className="w-5 h-5 text-emerald-400" />
                  Verified Credentials & Certifications
                </h2>
                <p className="text-slate-400 text-xs mt-1">Cryptographically authenticated proof of competency frameworks completed.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certificates.map((cert) => (
                  <div 
                    key={cert.id} 
                    onClick={() => setSelectedCert(cert)}
                    className="bg-[#0b1524]/20 border border-white/5 hover:border-emerald-500/30 rounded-xl p-4 flex items-center justify-between transition-all group cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                        {cert.id}
                      </span>
                      <h3 className="text-sm font-bold text-white leading-snug group-hover:text-emerald-300 transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 font-medium">Verification pending module conclusion</p>
                    </div>

                    <button 
                      className="p-2.5 rounded-lg bg-white/5 hover:bg-red-500/10 hover:text-red-400 transition-all text-slate-400 shrink-0 ml-4 border border-white/5"
                      title="Certificate Locked"
                    >
                      <Lock className="w-4 h-4 text-slate-500 group-hover:text-amber-500 transition-colors" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ─── RIGHT COLUMN: INTERACTIVE TARGET TRACK ─── */}
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-black text-white tracking-tight">Interactive Target Track</h2>
              <p className="text-slate-500 text-xs">Logged Account Progression Metrics.</p>
            </div>

            {/* Target Checklist Engine Block */}
            <div className="bg-[#0b1524]/60 border border-white/10 rounded-2xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />

              {/* Progress Gauge Headers */}
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-300">Milestone Compilation Completion</span>
                <span className="text-xs font-black text-emerald-400">{progressPercent}%</span>
              </div>

              {/* Master Telemetry Bar */}
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden mb-6 border border-white/5">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-500" 
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Dynamic Checklist Node Iteration */}
              <div className="space-y-3.5">
                {checklist.map((item) => (
                  <div 
                    key={item.id}
                    onClick={() => toggleCheck(item.id)}
                    className="flex items-start gap-3 cursor-pointer group text-left"
                  >
                    <div className="mt-0.5 shrink-0 transition-transform group-hover:scale-105">
                      {item.done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 fill-emerald-400/10" />
                      ) : (
                        <div className="w-4 h-4 rounded-md border-2 border-slate-600 group-hover:border-slate-400 transition-colors" />
                      )}
                    </div>
                    <span className={`text-xs font-medium transition-colors ${
                      item.done ? "text-slate-500 line-through decoration-slate-600" : "text-slate-300 group-hover:text-white"
                    }`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Telemetry Account Footer Metric Tag */}
            <div className="flex items-center gap-2 bg-white/5 border border-white/5 px-4 py-3 rounded-xl text-[11px] text-slate-400 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400/70 shrink-0" />
              <span>Identity node locked under cryptographically safe session.</span>
            </div>
          </div>

        </div>
      </div>

     {/* ─── INTERACTIVE MODAL: LOCKED CERTIFICATE PREVIEW POPUP ─── */}
{selectedCert && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md transition-opacity animate-fade-in">
    <div className="bg-[#0b1422] border border-white/10 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative space-y-6 overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute -top-12 -left-12 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Close Button */}
      <button 
        onClick={() => setSelectedCert(null)}
        className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors p-1 bg-white/5 rounded-lg border border-white/5 z-20"
      >
        <X className="w-4 h-4" />
      </button>

      {/* Typography Content */}
      <div className="text-center space-y-1 relative z-10">
        <span className="text-[9px] font-mono text-amber-400 font-black tracking-widest bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 uppercase">
          Credential Locked • Preview Mode
        </span>
        <h3 className="text-xl font-extrabold text-white tracking-tight pt-2">
          {selectedCert.title}
        </h3>
        <p className="text-slate-400 text-xs max-w-sm mx-auto leading-relaxed">
          Complete remaining milestones to unlock and sign your official cryptographic certificate.
        </p>
      </div>

      {/* ─── CERTIFICATE VISUAL PREVIEW CONTAINER ─── */}
      <div className="relative rounded-xl border border-white/10 bg-[#040912] aspect-[1.414/1] w-full overflow-hidden shadow-inner group">
        
        {/* Blurred/Scaled Certificate Mockup representing the premium design */}
        <div className="absolute inset-0 p-6 flex flex-col justify-between opacity-40 blur-[5px] scale-[0.98] pointer-events-none select-none select-none bg-gradient-to-b from-[#070f1e] to-[#040912]">
          {/* Certificate Mini-Header */}
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-1.5 opacity-60">
              <div className="w-5 h-5 rounded bg-white/10" />
              <div className="h-2 w-16 bg-white/20 rounded" />
            </div>
            <div className="h-3 w-20 bg-white/10 rounded-full" />
          </div>
          {/* Certificate Mini-Body */}
          <div className="text-center space-y-2 my-auto">
            <div className="h-2 w-24 bg-white/20 rounded mx-auto" />
            <div className="h-5 w-48 bg-white/30 rounded mx-auto" />
            <div className="h-1.5 w-40 bg-white/10 rounded mx-auto" />
          </div>
          {/* Certificate Mini-Footer */}
          <div className="flex justify-between items-end border-t border-white/5 pt-3">
            <div className="space-y-1"><div className="h-2 w-12 bg-white/10 rounded" /></div>
            <div className="h-4 w-28 bg-emerald-500/20 rounded" />
            <div className="space-y-1"><div className="h-2 w-16 bg-white/10 rounded" /></div>
          </div>
        </div>

        {/* Floating Lock Overlay Centerpiece */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors">
          <div className="w-14 h-14 bg-[#0b1422]/90 border border-amber-500/30 rounded-2xl flex items-center justify-center shadow-xl shadow-black/50 relative">
            <Lock className="w-6 h-6 text-amber-400" />
          </div>
          <span className="mt-3 text-[10px] font-mono font-bold text-slate-300 tracking-wider drop-shadow">
            TRACK VERIFICATION PENDING
          </span>
        </div>
      </div>

      {/* Progress & Actions Section */}
      <div className="space-y-4 relative z-10">
        <div className="bg-white/5 border border-white/5 rounded-xl p-4 space-y-2.5">
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="text-slate-400">Track Requirement Progress</span>
            <span className="text-emerald-400 font-bold">{progressPercent}% Achieved</span>
          </div>
          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <button 
          onClick={() => setSelectedCert(null)}
          className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all font-bold text-xs rounded-xl tracking-wide text-white uppercase"
        >
          Return to Terminal Session
        </button>
      </div>

    </div>
  </div>
)}
    </div>
  );
}