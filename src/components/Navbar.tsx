import React, { useState, useEffect } from "react";
import CodeWynLogo from "./CodeWynLogo";
import { Menu, X, Terminal, ArrowUpRight, PhoneCall, Mail } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Terminal Home", href: "#home" },
    { name: "Services Matrix", href: "#services" },
    { name: "Sandbox Projects", href: "#sandbox" },
    { name: "Core Vision", href: "#vision" },
    { name: "Elite Engineers", href: "#team" },
  ];

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-dark/85 backdrop-blur-md border-b border-slate-800/80 py-3.5 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 xl:px-12 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <a href="#home" className="flex items-center gap-3 group">
          <CodeWynLogo size={42} animated={true} />
          <div className="flex flex-col font-display leading-none">
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold tracking-tight text-white group-hover:text-amber-400 transition-colors">CODE</span>
              <span className="text-xl font-bold tracking-tight text-brand-yellow">WYN</span>
              <span className="bg-brand-yellow/10 border border-brand-yellow/30 text-[10px] text-brand-yellow font-mono px-1.5 py-0.5 rounded font-bold ml-1.5 glow-text">DEV</span>
            </div>
            <span className="text-[10px] tracking-[0.25em] text-slate-500 font-mono mt-0.5">BUILD STARTUP</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {menuItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="font-mono text-xs tracking-wide text-slate-400 hover:text-brand-yellow transition-colors duration-200 py-1.5 border-b border-transparent hover:border-brand-yellow/30"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="h-4 w-px bg-slate-800"></div>

          {/* Quick Contacts Header Panel */}
          <div className="flex items-center gap-4 text-xs font-mono">
            <a 
              href="mailto:codewynbuild@gmail.com" 
              className="flex items-center gap-1.5 text-slate-400 hover:text-brand-yellow transition"
              title="Send direct email"
            >
              <Mail className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">codewynbuild@gmail.com</span>
            </a>
            
            <a
              href="#contact"
              className="bg-brand-yellow text-slate-950 font-mono text-xs font-bold px-4 py-2 rounded-lg border border-brand-yellow hover:bg-transparent hover:text-brand-yellow hover:shadow-[0_0_15px_rgba(244,180,26,0.3)] transition-all duration-300 flex items-center gap-1.5 uppercase"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Connect Terminal</span>
            </a>
          </div>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-slate-400 hover:text-white p-2 rounded-lg border border-slate-800 hover:bg-slate-900 transition focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-brand-yellow" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Sliding Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full inset-x-0 bg-brand-dark/95 backdrop-blur-lg border-b border-slate-800 p-6 flex flex-col gap-6 animate-[fadeIn_0.2s_ease-out]">
          <ul className="flex flex-col gap-4 font-mono text-sm">
            {menuItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-slate-300 hover:text-brand-yellow py-2 border-b border-slate-900"
                >
                  &gt; {item.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 font-mono text-xs border-t border-slate-900 pt-4">
            <a 
              href="mailto:codewynbuild@gmail.com" 
              className="flex items-center gap-2 text-slate-400 py-1"
            >
              <Mail className="w-4 h-4 text-brand-yellow" />
              <span>codewynbuild@gmail.com</span>
            </a>
            <div className="flex items-center gap-2 text-slate-400 py-1">
              <PhoneCall className="w-4 h-4 text-brand-yellow" />
              <span>+975 77119073 / 17364171</span>
            </div>
            
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-brand-yellow text-slate-950 text-center font-bold py-2.5 rounded-lg border border-brand-yellow uppercase tracking-wider flex items-center justify-center gap-2 mt-2"
            >
              <Terminal className="w-4 h-4" />
              <span>Launch Contact Portal</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
