/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { GraduationCap, Award, Microscope, Search, Bell, HelpCircle, Compass, Zap, Flame } from "lucide-react";
import { PortalType } from "../types";

interface PortalSelectionProps {
  onSelectPortal: (portal: PortalType) => void;
  triggerAuth: () => void;
  userLoggedIn: boolean;
}

export default function PortalSelection({ onSelectPortal, triggerAuth, userLoggedIn }: PortalSelectionProps) {
  return (
    <div id="landing-page-root" className="min-h-screen bg-[#02040a] text-slate-200 relative overflow-hidden font-sans flex flex-col">
      
      {/* Nebula Background Effects */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full" style={{ background: "radial-gradient(circle, rgba(63,94,251,0.45) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full" style={{ background: "radial-gradient(circle, rgba(252,70,107,0.2) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] rounded-full" style={{ background: "radial-gradient(circle, rgba(147,51,234,0.3) 0%, transparent 70%)", filter: "blur(60px)" }} />
      </div>

      {/* Star field simulation overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "50px 50px" }} />

      {/* Navigation Bar */}
      <nav className="h-16 flex items-center justify-between px-8 bg-black/40 backdrop-blur-md border-b border-white/10 z-20 relative">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center border border-white/20">
            <div className="w-4 h-4 rounded-full border-2 border-white animate-pulse" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white uppercase italic font-display">Nebulae Navigator <span className="text-blue-400 font-sans not-italic text-xs font-semibold">V2</span></span>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            {!userLoggedIn ? (
              <button
                onClick={triggerAuth}
                className="px-4 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold uppercase tracking-widest text-slate-200 hover:text-white transition cursor-pointer"
              >
                Scholar Login
              </button>
            ) : (
              <div className="flex items-center gap-2 text-[10px] bg-white/5 px-3 py-1 rounded-full border border-white/10 text-emerald-400 font-mono tracking-widest font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>OBSERVER CONNECTED</span>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Hero Viewport */}
      <header className="flex-1 max-w-6xl mx-auto px-6 pt-16 pb-12 text-center relative z-10 flex flex-col justify-center items-center">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 px-3.5 py-1.5 rounded-full text-[10px] text-blue-300 font-mono tracking-wider mb-6">
          <Compass className="w-3.5 h-3.5 animate-spin-slow" />
          <span className="uppercase font-bold">CELESTIAL GATEWAY STABLE • ONLINE</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-sans font-black text-white leading-tight tracking-tighter mb-4 uppercase">
          SELECT YOUR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            DESTINATION
          </span>
        </h1>

        <p className="text-slate-400 max-w-xl mb-12 text-xs md:text-sm leading-relaxed font-sans">
          Embark on interactive celestial voyages. Learn planetary astrophysics, review space compositions, explore live solar radar coordinates, and consult your custom co-pilot.
        </p>

        {/* Dual Gateways styled exactly as requested in Sleek Interface */}
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl w-full mx-auto mb-16">
          
          {/* Gateway 1: Academy Portal */}
          <button
            onClick={() => onSelectPortal("academy")}
            className="group relative w-full bg-blue-600/5 hover:bg-blue-600/10 border border-blue-500/20 hover:border-blue-500/40 rounded-2xl p-6 flex flex-col items-center justify-between text-center transition-all duration-300 cursor-pointer h-56"
          >
            <div className="w-12 h-12 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center text-xl font-bold font-display border border-blue-500/20 group-hover:scale-110 transition duration-300">A</div>
            <div className="my-2">
              <div className="font-bold text-lg text-white font-display tracking-tight uppercase group-hover:text-blue-300 transition">Academy Portal</div>
              <div className="text-[9px] text-blue-400 tracking-[0.2em] font-bold uppercase mt-1">Beginner Learning & Progress</div>
            </div>
            <p className="text-slate-400 text-[10px] leading-relaxed max-w-xs mt-1">
              Interactive celestial orbits, 5 chapters of space science, and adaptive tests.
            </p>
            <div className="text-[10px] font-bold text-blue-400 mt-3 flex items-center gap-1 group-hover:translate-x-1 transition-all">
              START TRAINING <Zap className="w-3 h-3" />
            </div>
          </button>
          
          {/* Gateway 2: Research Portal */}
          <button
            onClick={() => onSelectPortal("research")}
            className="group relative w-full bg-purple-600/5 hover:bg-purple-600/10 border border-purple-500/20 hover:border-purple-500/40 rounded-2xl p-6 flex flex-col items-center justify-between text-center transition-all duration-300 cursor-pointer h-56"
          >
            <div className="w-12 h-12 rounded-full bg-purple-500/10 text-purple-400 flex items-center justify-center text-xl font-bold font-display border border-purple-500/20 group-hover:scale-110 transition duration-300">R</div>
            <div className="my-2">
              <div className="font-bold text-lg text-white font-display tracking-tight uppercase group-hover:text-purple-300 transition">Research Portal</div>
              <div className="text-[9px] text-purple-400 tracking-[0.2em] font-bold uppercase mt-1">Advanced Astrophysicist Portfolios</div>
            </div>
            <p className="text-slate-400 text-[10px] leading-relaxed max-w-xs mt-1">
              Gas composition metrics, real ISS vectors, live Mars rover telemetry, and NASA news cards.
            </p>
            <div className="text-[10px] font-bold text-purple-400 mt-3 flex items-center gap-1 group-hover:translate-x-1 transition-all">
              INITIATE INQUIRY <Microscope className="w-3 h-3" />
            </div>
          </button>

        </div>
      </header>

      {/* Platform Features Section with Glass Panel Bento Blocks */}
      <section className="bg-black/20 border-y border-white/10 py-16 px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white font-display text-center mb-12 uppercase">
            A Stellar Space Learning Architecture
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="glass-panel p-5 rounded-2xl text-left hover:border-blue-500/30 transition duration-300">
              <Compass className="w-5 h-5 text-blue-400 mb-2.5" />
              <h4 className="font-bold text-xs uppercase tracking-wider mb-1.5 text-slate-200 font-display">Interactive universe</h4>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Click, pan, and zoom orbits around stars, gas clouds, and dense gravity wells inside our visual canvas simulator.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl text-left hover:border-indigo-500/30 transition duration-300">
              <Flame className="w-5 h-5 text-indigo-400 mb-2.5" />
              <h4 className="font-bold text-xs uppercase tracking-wider mb-1.5 text-slate-200 font-display">Gamified Setup</h4>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Unlock achievements, level up your ranking files, maintain daily explorer active streaks, and collect medals.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl text-left hover:border-amber-500/30 transition duration-300">
              <Award className="w-5 h-5 text-amber-500 mb-2.5" />
              <h4 className="font-bold text-xs uppercase tracking-wider mb-1.5 text-slate-200 font-display">Verified Certifications</h4>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Graduate planetary solar programs and print real-time verifiable PDF micro-credentials with secure QR codes.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl text-left hover:border-purple-500/30 transition duration-300">
              <Zap className="w-5 h-5 text-purple-400 mb-2.5" />
              <h4 className="font-bold text-xs uppercase tracking-wider mb-1.5 text-slate-200 font-display">NOVA AI Tutor</h4>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Smart Gemini-fueled co-pilot aligned with academic guidelines and research level query databases.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl text-left hover:border-teal-500/30 transition duration-300">
              <Search className="w-5 h-5 text-teal-400 mb-2.5" />
              <h4 className="font-bold text-xs uppercase tracking-wider mb-1.5 text-slate-200 font-display">Research Journals</h4>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Explore catalogs of astrobiological bookmarks, saved notes, scientific models, and planetary chemistry.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl text-left hover:border-rose-500/30 transition duration-300">
              <Bell className="w-5 h-5 text-rose-450 mb-2.5" />
              <h4 className="font-bold text-xs uppercase tracking-wider mb-1.5 text-slate-200 font-display">Live Space telemetry</h4>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Real-time orbital tracking coordinates from ISS, Mars rover Sol telemetry, and next launch schedules.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Bar configured exactly from requested Sleek layout elements */}
      <footer className="h-12 bg-black border-t border-white/10 px-8 flex items-center justify-between z-20 relative text-xs">
        <div className="flex gap-6 select-none">
          <span className="text-[9px] text-slate-500 uppercase tracking-widest">© 2026 Astronomy Academy Global</span>
          <span className="text-[9px] text-slate-500 uppercase tracking-widest hidden md:inline">Powered by NASA Data API</span>
        </div>
        <div className="flex gap-4">
          <span className="text-[9px] text-emerald-500 uppercase tracking-widest font-mono">● Deep Space Telemetry: Active</span>
          <span className="text-[9px] text-blue-400 uppercase tracking-widest italic font-mono hidden sm:inline">Telemetry Secure</span>
        </div>
      </footer>

    </div>
  );
}
