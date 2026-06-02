/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import InteractiveAppShowcase from "./components/InteractiveAppShowcase";
import ThimphuRadar from "./components/ThimphuRadar";
import ContactForm from "./components/ContactForm";
import CodeWynLogo from "./components/CodeWynLogo";
import { TEAM_MEMBERS, SERVICES } from "./data";
import { 
  ArrowRight, 
  Terminal, 
  Cpu, 
  Globe, 
  Layers, 
  CheckCircle, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Code2, 
  Network,
  Users,
  Compass,
  ArrowUpRight,
  MapPin,
  Mail,
  PhoneCall
} from "lucide-react";

export default function App() {
  const [selectedFounder, setSelectedFounder] = useState<number>(0);

  return (
    <div className="min-h-screen bg-brand-dark text-slate-100 font-sans selection:bg-brand-yellow selection:text-slate-900 tech-grid relative overflow-hidden scanline">
      {/* Decorative Background Glows */}
      <div className="absolute top-[10%] left-[20%] w-[35rem] h-[35rem] bg-brand-yellow/5 rounded-full blur-[10rem] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[10%] w-[45rem] h-[45rem] bg-amber-600/5 rounded-full blur-[12rem] pointer-events-none"></div>

      {/* Embedded Floating Navigation */}
      <Navbar />

      {/* HERO HERO SECTION */}
      <header id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 max-w-7xl mx-auto px-6 sm:px-8 xl:px-12 flex flex-col items-center">
        
        {/* Animated Badge Code Alert */}
        <div className="mb-6 flex items-center gap-2 px-3 py-1 bg-brand-yellow/10 border border-brand-yellow/30 text-brand-yellow font-mono text-xs rounded-full glow-text animate-pulse">
          <Terminal className="w-4 h-4" />
          <span>SYSTEM READY // NEURAL GATEWAY ACTIVE</span>
        </div>

        {/* Brand Slogan Centered Display */}
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-center tracking-tight text-white leading-[1.05] max-w-4xl mb-6">
          Architecting Absolute <span className="text-brand-yellow glow-text">Digital Advancement</span> inside Bhutan.
        </h1>

        <p className="max-w-xl text-center text-slate-400 text-sm sm:text-base leading-relaxed mb-10 font-sans">
          We are <span className="text-white font-semibold">CodeWyn Dev</span>. An elite, agile software engineering startup building custom websites, mobile apps, industrial manufacturing controllers, and compliant POS systems based in Olakha, Thimphu.
        </p>

        {/* CTA Actions */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a
            href="#sandbox"
            className="bg-brand-yellow text-slate-950 px-8 py-3.5 rounded-xl font-mono text-sm font-bold border border-brand-yellow hover:bg-transparent hover:text-brand-yellow hover:shadow-[0_0_20px_rgba(244,180,26,0.3)] transition-all duration-300 text-center uppercase tracking-wider flex items-center justify-center gap-2 group"
          >
            <span>Launch Work Sandbox</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </a>
          
          <a
            href="#contact"
            className="bg-slate-900/60 text-slate-300 border border-slate-800 px-8 py-3.5 rounded-xl font-mono text-sm font-bold hover:bg-slate-800/80 hover:border-slate-700 transition-all text-center uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <Terminal className="w-4 h-4 text-brand-yellow" />
            <span>Open Contact Port</span>
          </a>
        </div>

        {/* Three Slogans Footer: WE CODE. WE BUILD. WE GROW. */}
        <div className="mt-16 w-full max-w-5xl border-t border-slate-800/80 pt-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center font-display uppercase tracking-widest text-[#F4B41A]">
          <div className="flex flex-col items-center gap-2">
            <span className="text-slate-500 font-mono text-[10px] lowercase">&gt; phase_one</span>
            <h3 className="text-xl font-bold text-white flex items-center gap-1.5 leading-none">
              WE <span className="text-brand-yellow">CODE.</span>
            </h3>
            <p className="font-sans normal-case tracking-normal text-slate-500 text-xs mt-1">Robust pipelines optimized for atomic calculations</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-slate-500 font-mono text-[10px] lowercase">&gt; phase_two</span>
            <h3 className="text-xl font-bold text-white flex items-center gap-1.5 leading-none">
              WE <span className="text-brand-yellow">BUILD.</span>
            </h3>
            <p className="font-sans normal-case tracking-normal text-slate-500 text-xs mt-1">Modular fullstack containers deploying across clouds</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-slate-500 font-mono text-[10px] lowercase">&gt; phase_three</span>
            <h3 className="text-xl font-bold text-white flex items-center gap-1.5 leading-none">
              WE <span className="text-brand-yellow">GROW.</span>
            </h3>
            <p className="font-sans normal-case tracking-normal text-slate-500 text-xs mt-1">Digitization scaling businesses into economic peaks</p>
          </div>
        </div>

      </header>

      {/* REVOLUTIONARY VISION BLOCK */}
      <section id="vision" className="border-y border-slate-800 bg-[#141822]/10 py-16">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 text-center relative">
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] select-none pointer-events-none">
            <CodeWynLogo size={180} animated={false} />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#07090D] border border-slate-800 font-mono text-[10px] text-slate-400 uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-brand-yellow" />
            Our Vision Anthem
          </div>

          <blockquote className="font-display text-lg sm:text-2xl md:text-3xl font-medium text-white italic leading-relaxed max-w-4xl mx-auto mb-6">
            "To provide <span className="text-brand-yellow not-italic font-bold">digital ease</span>, robust online presence for businesses, and instill <span className="text-brand-yellow not-italic font-bold">digitization</span> as an index of advancement for people, country, and system."
          </blockquote>
          
          <div className="h-6 w-px bg-brand-yellow/30 mx-auto mb-4"></div>
          
          <div className="font-mono text-[11px] text-slate-500 uppercase tracking-widest font-bold">
            CodeWyn Dev Sincere Directives // Olakha, Thimphu
          </div>
        </div>
      </section>

      {/* CORE SERVICES MATRIX */}
      <section id="services" className="max-w-7xl mx-auto px-6 sm:px-8 xl:px-12 py-20">
        
        {/* Section Title */}
        <div className="mb-14 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-yellow animate-pulse"></span>
            <span className="font-mono text-xs tracking-widest text-[#F4B41A] uppercase">Active Service Divisions</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Comprehensive Digital Infrastructure
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mt-2">
            We cover high-performance customer-facing interfaces, responsive mobile tools, and corporate back-office automation arrays designed specifically to drive regional digitizations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <div 
              key={service.id} 
              className="bg-[#141822]/35 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-brand-yellow/50 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div>
                {/* SVG/Dynamic Icon representative */}
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-6 group-hover:bg-brand-yellow group-hover:text-slate-950 group-hover:border-brand-yellow transition-all duration-300">
                  {service.iconName === "Globe" && <Globe className="w-5 h-5 text-brand-yellow group-hover:text-slate-950" />}
                  {service.iconName === "Cpu" && <Cpu className="w-5 h-5 text-brand-yellow group-hover:text-[#0B0C10]" />}
                  {service.iconName === "ShoppingBag" && <Zap className="w-5 h-5 text-brand-yellow group-hover:text-[#0B0C10]" />}
                </div>

                <h3 className="font-display font-medium text-xl text-white mb-2 group-hover:text-brand-yellow transition-colors duration-200">
                  {service.title}
                </h3>
                
                <p className="text-slate-300 text-sm leading-relaxed mb-6 font-sans">
                  {service.description}
                </p>
              </div>

              <div>
                {/* Features small bullet list */}
                <div className="border-t border-slate-850 pt-5 mb-5 space-y-2 font-mono text-[10.5px] text-slate-400">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-1.5 leading-snug">
                      <span className="text-brand-yellow font-bold select-none">&gt;</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech chip tag list */}
                <div className="flex flex-wrap gap-1.5">
                  {service.techStack.map((tech) => (
                    <span 
                      key={tech} 
                      className="font-mono text-[9px] font-medium text-indigo-300 bg-indigo-950/25 border border-indigo-900/40 px-2 py-0.5 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* EXQUISITE INTERACTIVE LIVE SANDBOX PORTFOLIO */}
      <section id="sandbox" className="border-y border-slate-800 bg-[#07090D] py-20 relative">
        <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-brand-dark to-transparent pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 xl:px-12">
          
          {/* Portfolio section header */}
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-brand-yellow/10 border border-brand-yellow/20 font-mono text-[10px] text-brand-yellow uppercase tracking-widest mb-3">
              <Code2 className="w-3.5 h-3.5 text-brand-yellow animate-spin" />
              Live Workspace Playground
            </div>
            
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-none mb-4">
              Explore Our Live Software Prototypes
            </h2>
            <p className="text-slate-400 text-sm max-w-2xl mx-auto font-sans leading-relaxed">
              Don't just view static images. Interact with our real software simulators built with CodeWyn technical stacks. Launch each application sandbox right below!
            </p>
          </div>

          {/* Embed the majestic Interactive Simulator */}
          <InteractiveAppShowcase />

        </div>
      </section>

      {/* CLOCK & RADAR SPACE MAP CO-LOCATE */}
      <section id="radar-base" className="max-w-7xl mx-auto px-6 sm:px-8 xl:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-yellow animate-ping"></span>
              <span className="font-mono text-xs text-brand-yellow font-bold uppercase">PHYSICAL CO-LOCATION COORDINATES</span>
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Anchored in Thimphu
            </h2>
            
            <p className="text-sm text-slate-350 leading-relaxed font-sans">
              Our core developer network operates in the high valleys of Thimphu. Perched at 2,300 meters above sea level in Olakha, we are physically and culturally co-located with local merchant stores, manufacturing plants, and administrative districts.
            </p>

            <div className="pt-3 font-mono text-[11px] text-slate-400 space-y-2.5">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-brand-yellow" />
                <span>Immediate localized post-purchase system audits</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-brand-yellow" />
                <span>On-premise hardware integrations in Olakha & Babesa districts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-brand-yellow" />
                <span>24 hours on-site emergency physical disaster recovery operations</span>
              </div>
            </div>
          </div>

          {/* Right embedded radar */}
          <div className="lg:col-span-7">
            <ThimphuRadar />
          </div>

        </div>
      </section>

      {/* THREE CO-FOUNDERS DOSSIER */}
      <section id="team" className="border-t border-slate-800 bg-[#141822]/10 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 xl:px-12">
          
          {/* Founder Section head */}
          <div className="mb-14 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Users className="w-4 h-4 text-brand-yellow" />
              <span className="font-mono text-xs tracking-widest text-brand-yellow uppercase">CodeWyn Engineering Command</span>
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Meet Our Founder Pioneers
            </h2>
            
            <p className="text-sm text-slate-400 max-w-xl mx-auto mt-2">
              The three key architects writing, building, and deploying CodeWyn innovations. Direct lines of developer access guarantee absolute quality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((founder, index) => {
              const isSelected = selectedFounder === index;
              return (
                <div 
                  key={index}
                  onClick={() => setSelectedFounder(index)}
                  className={`border rounded-2xl p-6 transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "bg-brand-gray/60 border-brand-yellow/80 translate-y-[-2px] pulse-glow"
                      : "bg-brand-dark/40 border-slate-800 hover:border-slate-700 hover:bg-[#141822]/40"
                  }`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    {/* Symbol monogram circle */}
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${founder.avatarColor} flex items-center justify-center text-white font-mono font-bold text-sm tracking-widest shadow-lg`}>
                      {founder.initials}
                    </div>

                    <div>
                      <h4 className="font-display font-medium text-lg text-white group-hover:text-brand-yellow">
                        {founder.name}
                      </h4>
                      <p className="font-mono text-[10.5px] text-brand-yellow font-bold uppercase mt-0.5 tracking-wider">{founder.role}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans mb-5 h-20 overflow-y-auto">
                    {founder.bio}
                  </p>

                  <div className="border-t border-slate-850 pt-4 mt-2">
                    <span className="font-mono text-[9px] text-slate-500 uppercase tracking-wider block mb-2 font-bold select-none">Specialized Technical Core:</span>
                    <div className="flex flex-wrap gap-1">
                      {founder.skills.map((skill, sIdx) => (
                        <span 
                          key={sIdx} 
                          className="font-mono text-[9px] text-slate-300 bg-slate-900/80 border border-slate-800 px-2 py-0.5 rounded"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Contact Indicators under name */}
                  <div className="mt-4 pt-4 border-t border-slate-850/40 flex items-center justify-between text-slate-500 text-[10px] font-mono">
                    <span className="flex items-center gap-1 text-[9.5px]">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping inline-block"></span>
                      ACTIVE NODE
                    </span>
                    <div className="flex gap-2">
                      <span className="hover:text-brand-yellow block transition-colors duration-150 py-0.5">/github</span>
                      <span className="hover:text-brand-yellow block transition-colors duration-150 py-0.5">/linkedin</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECURE DIRECT CONDUIT (CONTACT TERMINAL) */}
      <section id="contact-central" className="max-w-7xl mx-auto px-6 sm:px-8 xl:px-12 py-20 pb-28">
        
        {/* Contact panel titles */}
        <div className="mb-14 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-yellow animate-ping"></span>
            <span className="font-mono text-xs tracking-widest text-brand-yellow uppercase">Pipeline Connector</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-none">
            Establish Integration Pathway
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-2">
            Initialize high-priority communications directly. Fill the standardized responsive input slots on the right, or switch to the Developer line CLI.
          </p>
        </div>

        {/* Emplace dual terminal form contact container */}
        <ContactForm />

      </section>

      {/* HIGH TECH FOOTER BLOCK */}
      <footer className="border-t border-slate-850 bg-[#07090D] py-10 selection:bg-slate-300 selection:text-slate-950">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 xl:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-2 group">
            <CodeWynLogo size={32} animated={false} />
            <div className="flex flex-col font-mono text-left select-none">
              <span className="text-white text-xs font-bold leading-none tracking-wide">CODEWYN DEV Ltd.</span>
              <span className="text-[9.5px] text-slate-500 mt-0.5">Olakha Node, Thimphu, Kingdom of Bhutan</span>
            </div>
          </div>

          {/* Copyright logs on UTC standard */}
          <div className="text-center md:text-right font-mono text-[10px] text-slate-500 space-y-1">
            <div>
              &copy; 2026 CodeWyn Build Startup. All security registries compiled standard.
            </div>
            <div>
              Platform operations synced on <span className="text-brand-yellow/80">UTC Timezone</span> // Code and Build are registered values.
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
