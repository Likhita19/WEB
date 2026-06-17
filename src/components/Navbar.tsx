/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  LogOut, GraduationCap, Microscope, Shield, User, Flame, 
  Search, Compass, X, ArrowUpRight, BadgeHelp, LayoutDashboard 
} from "lucide-react";
import { Profile, PortalType, UserRank } from "../types";
import { CELESTIAL_OBJECTS } from "../data/celestial";

interface NavbarProps {
  user: Profile;
  portal: PortalType;
  onChangePortal: (portal: PortalType) => void;
  onLogout: () => void;
  onNavigateTo: (destination: "dashboard" | "profile" | "admin" | "landing") => void;
  activeView: string;
}

export default function Navbar({
  user,
  portal,
  onChangePortal,
  onLogout,
  onNavigateTo,
  activeView
}: NavbarProps) {
  // Search Overlay State
  const [showSearch, setShowSearch] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchResults, setSearchResults] = useState<any[]>([]);

  // Calculate XP boundaries
  const getXpPercent = (xp: number) => {
    if (xp <= 200) return (xp / 200) * 100;
    if (xp <= 500) return ((xp - 200) / 300) * 100;
    if (xp <= 1000) return ((xp - 500) / 500) * 100;
    if (xp <= 1800) return ((xp - 1000) / 800) * 100;
    if (xp <= 3000) return ((xp - 1800) / 1200) * 100;
    if (xp <= 5000) return ((xp - 3000) / 2000) * 100;
    return 100;
  };

  const getNextRankXp = (rank: UserRank) => {
    switch (rank) {
      case UserRank.CADET: return "200 XP";
      case UserRank.EXPLORER: return "500 XP";
      case UserRank.NAVIGATOR: return "1,000 XP";
      case UserRank.SCIENTIST: return "1,800 XP";
      case UserRank.ASTRONOMER: return "3,000 XP";
      case UserRank.COSMOLOGIST: return "5,000 XP";
      default: return "MAX LEVEL";
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const q = searchQuery.toLowerCase();
    const results: any[] = [];

    // Search catalog bodies
    CELESTIAL_OBJECTS.forEach((obj) => {
      if (obj.name.toLowerCase().includes(q) || obj.id.includes(q)) {
        results.push({
          type: "Celestial Body",
          title: obj.name,
          desc: obj.shortDescription,
          action: () => alert(`Select ${obj.name} in the dashboard to review chapters!`)
        });
      }
      // Search chapters
      obj.academy.chapters.forEach((ch) => {
        if (ch.title.toLowerCase().includes(q) || ch.content.toLowerCase().includes(q)) {
          results.push({
            type: "Academy Chapter",
            title: `${obj.name}: ${ch.title}`,
            desc: ch.content.slice(0, 100) + "...",
            action: () => alert(`Select ${obj.name} and read ${ch.title} in the Academy!`)
          });
        }
      });
    });

    // Simulated launches/additional updates
    const spaceData = ["Mars Rovers", "James Webb Space Telescope", "ISS Orbits", "Asteroid Apophis"];
    spaceData.forEach((s) => {
      if (s.toLowerCase().includes(q)) {
        results.push({
          type: "Space Data Tracker",
          title: `Telemetry: ${s}`,
          desc: `Live real-time space data tracking nodes inside Research dashboard.`,
          action: () => alert(`Enter research mode to audit live telemetry!`)
        });
      }
    });

    setSearchResults(results);
  };

  return (
    <header id="platform-navbar" className="bg-black/40 backdrop-blur-md border-b border-white/10 sticky top-0 z-40 select-none">
      <div id="nav-wrapper" className="max-w-7xl mx-auto px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
        
        {/* Brand/Portal Trigger */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onNavigateTo("landing")}
            className="flex items-center gap-3 text-white hover:opacity-85 transition text-left"
          >
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${portal === "academy" ? "from-blue-600 to-purple-600" : "from-amber-500 to-orange-600"} flex items-center justify-center border border-white/20 font-bold text-xs`}>
              <div className="w-4 h-4 rounded-full border-2 border-white animate-pulse" />
            </div>
            <div>
              <span className="font-bold text-base block tracking-tight uppercase italic font-display">NEBULAE NAVIGATOR <span className="text-blue-400 font-sans text-xs font-semibold not-italic">V2</span></span>
              <span className={`text-[9px] font-mono font-medium uppercase tracking-wider block ${portal === "academy" ? "text-blue-400" : "text-amber-400"}`}>
                {portal === "academy" ? "● Academy Portal" : "◆ Research Portal"}
              </span>
            </div>
          </button>

          {/* Quick switcher tabs */}
          <div className="hidden md:flex items-center bg-white/5 p-1 border border-white/10 rounded-xl text-xs gap-1">
            <button
              onClick={() => onChangePortal("academy")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition font-semibold tracking-wider text-[10px] uppercase ${portal === "academy" ? "bg-blue-600/20 text-blue-300 border border-blue-500/30 font-bold shadow-sm" : "text-slate-400 hover:text-white"}`}
              title="Academy mode"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Academy</span>
            </button>
            <button
              onClick={() => onChangePortal("research")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition font-semibold tracking-wider text-[10px] uppercase ${portal === "research" ? "bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold shadow-sm" : "text-slate-400 hover:text-white"}`}
              title="Research mode"
            >
              <Microscope className="w-3.5 h-3.5" />
              <span>Research</span>
            </button>
          </div>
        </div>

        {/* Dynamic Global Search bar */}
        <div className="flex-1 max-w-sm hidden lg:block">
          <button
            onClick={() => setShowSearch(true)}
            className="w-full flex items-center justify-between text-left text-xs bg-white/5 hover:bg-white/10 border border-white/10 text-slate-450 py-1.5 px-3.5 rounded-full transition"
          >
            <span className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[11px] text-slate-400">Search archives, launches...</span>
            </span>
            <span className="text-[9px] bg-white/10 py-0.5 px-1.5 rounded text-slate-300 font-mono">CTRL + K</span>
          </button>
        </div>

        {/* User stats widget & Dropdowns */}
        <div className="flex items-center gap-4">
          
          {/* Active daily Explorer Streak Flame */}
          <div className="hidden sm:flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-xs text-orange-400 font-mono shadow-sm" title="Active study streak">
            <Flame className="w-4 h-4 fill-orange-500/10 text-orange-400 animate-pulse" />
            <span className="font-bold">{user.streak} DAYS</span>
          </div>

          {/* Epic Compact Profile Capsule from Theme */}
          <div 
            onClick={() => onNavigateTo("profile")}
            className="flex items-center gap-3 bg-white/5 pl-2 pr-4 py-1 rounded-full border border-white/10 hover:border-blue-500/50 cursor-pointer transition duration-300"
            title="View Scholar Profile"
          >
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center text-xs font-bold text-white shadow-inner">
              {user.avatar || user.username.slice(0, 2).toUpperCase()}
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[11px] font-bold leading-tight text-white uppercase">{user.username}</span>
              <span className="text-[9px] text-blue-400 uppercase tracking-tighter">
                {user.rank} • {user.xp} XP
              </span>
            </div>
          </div>

          <div className="h-8 w-px bg-white/10"></div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onNavigateTo("dashboard")}
              className={`p-1.5 rounded-lg transition ${activeView === "dashboard" ? "bg-white/10 border border-white/15 text-white" : "text-slate-400 hover:text-white hover:bg-white/5"}`}
              title="Dashboard Hub"
            >
              <LayoutDashboard className="w-4 h-4" />
            </button>
            
            {user.role === "admin" && (
              <button
                onClick={() => onNavigateTo("admin")}
                className={`p-1.5 rounded-lg transition ${activeView === "admin" ? "bg-white/10 border border-white/15 text-white" : "text-slate-400 hover:text-white hover:bg-white/5"}`}
                title="Admin Control Room"
              >
                <Shield className="w-4 h-4 text-blue-450" />
              </button>
            )}

            <button
              onClick={onLogout}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-450 hover:bg-rose-950/20 transition ml-2"
              title="Logout Session"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* Global Search Overlay Modal */}
      {showSearch && (
        <div id="search-modal-box" className="fixed inset-0 z-50 flex justify-center p-4 bg-slate-950/80 backdrop-blur-sm pt-20">
          <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-xl shadow-2xl overflow-hidden p-4 h-fit text-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase font-mono font-semibold tracking-wider text-slate-400">Search Celestial Archive</span>
              <button onClick={() => { setShowSearch(false); setSearchResults([]); }} className="p-1 hover:bg-slate-800 rounded-full transition text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="flex gap-2 mb-4">
              <input
                type="text"
                autoFocus
                placeholder="Type keywords (e.g. Earth, Mars, APOD, Star, gravity)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800/80 rounded-lg py-2 px-3 focus:outline-none focus:border-blue-500 text-sm italic"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-xs font-semibold transition"
              >
                SEARCH
              </button>
            </form>

            <div className="max-h-60 overflow-y-auto divide-y divide-slate-800/60 font-sans text-xs">
              {searchResults.length === 0 && searchQuery && (
                <div className="py-8 text-center text-slate-500">
                  <BadgeHelp className="w-8 h-8 mx-auto text-slate-600 mb-2" />
                  <span>No records match query. Retry different variables.</span>
                </div>
              )}
              {searchResults.length === 0 && !searchQuery && (
                <div className="py-4 text-center text-slate-500 italic text-[11px]">
                  Stellar databases ready. Input keywords to index files.
                </div>
              )}
              {searchResults.map((resArr, i) => (
                <div key={i} className="py-2.5 first:pt-0 last:pb-0">
                  <span className="text-[10px] uppercase font-mono font-bold text-blue-400 bg-blue-900/25 px-1.5 py-0.5 rounded mr-2 inline-block mb-1">
                    {resArr.type}
                  </span>
                  <h4 className="font-bold text-slate-200 text-xs flex items-center gap-1.5">
                    {resArr.title}
                  </h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed mt-1">{resArr.desc}</p>
                  <button
                    onClick={() => { resArr.action(); setShowSearch(false); }}
                    className="text-[10px] text-blue-400 hover:underline flex items-center gap-0.5 mt-1.5"
                  >
                    <span>Focus Object</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </header>
  );
}
