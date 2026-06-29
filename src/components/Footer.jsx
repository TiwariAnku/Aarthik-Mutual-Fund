import React from "react";
import { Link } from "react-router-dom";

const FOOTER_LINKS = {
  company: [
    { label: "Aarthik Fund", href: "#" },
    { label: "Aarthik Mutual Fund", href: "#" },
    { label: "Mutual Info", href: "#" },
  ],
  explore: [
    { label: "About Us", href: "#" },
    { label: "Stock Courses", href: "#" },
    { label: "Courses", href: "#" },
    { label: "Learning Hub", href: "#" },
    { label: "My Courses", href: "#" },
  ],
  learning: [
    { label: "About Us", href: "#" },
    { label: "Aarthik Varsity", href: "/varsity" },
    { label: "Hybrid Funds", href: "#" },
    { label: "Processes", href: "#" },
  ],
  legal: [
    { label: "Blog", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Press", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Contact Us", href: "#" },
  ]
};

const SOCIAL_LINKS = [
  { 
    name: "Facebook",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/>
      </svg>
    ), 
    href: "#" 
  },
  { 
    name: "Twitter / X",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ), 
    href: "#" 
  },
  { 
    name: "Instagram",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
      </svg>
    ), 
    href: "#" 
  },
  { 
    name: "LinkedIn",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
      </svg>
    ), 
    href: "#" 
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#cbdcf4] text-[#4a5568] border-t border-[#b3cbe8] pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 border-b border-[#b3cbe8] pb-12">
        
        {/* Leftmost block: Company summary */}
        <div className="col-span-2 md:col-span-1 flex flex-col gap-3">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#00c896] to-[#0070f3] flex items-center justify-center text-white font-black text-xs">
              A
            </div>
            <span className="text-slate-800 font-extrabold text-sm tracking-tight">aarthik</span>
          </div>
          <p className="text-xs text-[#64748b] leading-relaxed max-w-[200px]">
            Build your financial future with aarthik. Learn mutual funds from industry experts.
          </p>
        </div>

        {/* Link Columns */}
        <div>
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-4">Company</h4>
          <ul className="space-y-2.5">
            {FOOTER_LINKS.company.map((link, idx) => (
              <li key={idx}>
                <a href={link.href} className="text-xs hover:text-slate-900 transition-colors">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-4">Explore</h4>
          <ul className="space-y-2.5">
            {FOOTER_LINKS.explore.map((link, idx) => (
              <li key={idx}>
                <a href={link.href} className="text-xs hover:text-slate-900 transition-colors">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-4">Learning</h4>
          <ul className="space-y-2.5">
            {FOOTER_LINKS.learning.map((link, idx) => (
              <li key={idx}>
                {link.href.startsWith('/') ? (
                  <Link to={link.href} className="text-xs hover:text-slate-900 transition-colors">{link.label}</Link>
                ) : (
                  <a href={link.href} className="text-xs hover:text-slate-900 transition-colors">{link.label}</a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-4">Legal</h4>
          <ul className="space-y-2.5">
            {FOOTER_LINKS.legal.map((link, idx) => (
              <li key={idx}>
                <a href={link.href} className="text-xs hover:text-slate-900 transition-colors">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="max-w-[1400px] mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748b]">
        <p>© Aarthik Mutual Fund. All rights reserved.</p>
        
        {/* Social Link Shell Grid */}
        <div className="flex items-center gap-3">
          <span className="font-semibold text-slate-700 mr-1">social:</span>
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.name}
              href={social.href}
              aria-label={`Follow us on ${social.name}`}
              className="w-8 h-8 rounded-full border border-[#b3cbe8] bg-white/40 text-slate-600 hover:text-slate-900 hover:bg-white hover:border-slate-400 flex items-center justify-center transition-all shadow-sm"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}