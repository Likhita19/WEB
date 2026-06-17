/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  User, Award, Trophy, Compass, Calendar, Sparkles, BookOpen, 
  Map, Mail, MessageSquareCode, Printer, CheckCircle, RefreshCw 
} from "lucide-react";
import { Profile } from "../types";

interface ProfileViewProps {
  user: Profile;
  userProgress: any;
  onRefreshProgress: () => void;
}

export default function ProfileView({
  user,
  userProgress,
  onRefreshProgress
}: ProfileViewProps) {
  const [bio, setBio] = useState<string>(user.bio || "");
  const [avatar, setAvatar] = useState<string>(user.avatar || "🚀");
  const [saving, setSaving] = useState<boolean>(false);
  const [msg, setMsg] = useState<string>("");

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    
    try {
      const response = await fetch(`/api/profile/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bio, avatarUrl: avatar })
      });
      const data = await response.json();
      if (response.ok) {
        setMsg("Telemetry profile file updated successfully!");
        onRefreshProgress();
      } else {
        setMsg("Failed updating files.");
      }
    } catch (err) {
      setMsg("Connection mismatch with central servers.");
    } finally {
      setSaving(false);
    }
  };

  const handlePrintCert = (certId: string) => {
    // Generate simple printable wrapper
    const printContent = document.getElementById(`certification-card-${certId}`);
    if (!printContent) return;

    const originalContent = document.body.innerHTML;
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Astronomy Certificate Delivery</title>
            <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
            <style>
              body { background-color: #030712; color: #f3f4f6; font-family: sans-serif; text-align: center; padding: 40px; }
              .cert-bg { max-width: 800px; margin: 0 auto; border: 8px double #fbbf24; background-color: #111827; padding: 50px; border-radius: 12px; }
            </style>
          </head>
          <body onload="window.print(); window.close();">
            <div class="cert-bg">
              ${printContent.outerHTML}
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <div id="profile-hub" className="max-w-6xl mx-auto px-4 py-8 font-sans space-y-8">
      
      {/* Profile Header Block */}
      <div id="profile-header-card" className="border border-slate-800 bg-slate-900/40 p-6 rounded-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-6 justify-between select-none">
        <div className="absolute top-0 right-0 w-80 h-80 bg-radial-gradient from-violet-600/10 to-transparent blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-center gap-4 relative z-10 text-center md:text-left">
          <div className="w-20 h-20 rounded-full bg-slate-950 border-2 border-indigo-500/80 flex items-center justify-center text-4xl shadow-lg shadow-indigo-950">
            {user.avatar || "🚀"}
          </div>
          <div className="space-y-1">
            <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-white mb-0.5">@{user.username.toLowerCase()}</h2>
            <p className="text-slate-400 font-sans text-xs max-w-sm italic">
              "{user.bio || "Observing orbital physics and gas clouds across dimensions..."}"
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-[10px] text-slate-500 font-mono mt-2">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span>OBSERVER ENLIST: {new Date(user.joinDate).toLocaleDateString()}</span>
              </span>
              <span className="bg-indigo-900/40 text-indigo-400 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                {user.role} Observer
              </span>
            </div>
          </div>
        </div>

        {/* Stats Summary cards */}
        <div className="grid grid-cols-3 gap-3 md:gap-4 font-mono text-[11px] relative z-10 w-full md:w-auto shrink-0 select-none">
          <div className="bg-slate-950/80 border border-slate-850 p-3 rounded-lg text-center">
            <span className="text-slate-500 uppercase block text-[9px] mb-0.5">Total XP</span>
            <span className="text-white text-base font-bold block">{user.xp}</span>
          </div>
          <div className="bg-slate-950/80 border border-slate-850 p-3 rounded-lg text-center">
            <span className="text-slate-500 uppercase block text-[9px] mb-0.5">Streak</span>
            <span className="text-orange-400 text-base font-bold block">{user.streak} DAYS</span>
          </div>
          <div className="bg-slate-950/80 border border-slate-850 p-3 rounded-lg text-center">
            <span className="text-slate-500 uppercase block text-[9px] mb-0.5">Rank file</span>
            <span className="text-indigo-400 text-[10px] font-bold block uppercase mt-1 leading-tight">{user.rank}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column: Profile update form (4 cols) */}
        <div className="lg:col-span-4 space-y-6 select-none">
          <div className="border border-slate-800 bg-slate-900/60 p-5 rounded-2xl space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
              <User className="w-4.5 h-4.5 text-indigo-400" />
              <h3 className="text-xs font-bold uppercase text-slate-200">Scholar File Telemetry</h3>
            </div>

            {msg && (
              <div className="text-[11px] bg-indigo-950/40 p-2 text-indigo-300 border border-indigo-900/40 rounded-lg text-center font-mono">
                {msg}
              </div>
            )}

            <form onSubmit={handleUpdateProfile} className="space-y-4 font-sans text-xs text-left">
              <div>
                <label className="block text-[11px] uppercase font-mono text-slate-400 mb-1">Scholar Avatar Badge</label>
                <select
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1.5 px-3 text-xs focus:outline-none text-white font-sans"
                >
                  <option value="🚀">🚀 Spaceship Cadet</option>
                  <option value="☄️">☄️ Comet Observer</option>
                  <option value="🪐">🪐 Ring System Expert</option>
                  <option value="🔭">🔭 Vector Telescope</option>
                  <option value="🦉">🦉 Astrobiologist Owl</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase font-mono text-slate-400 mb-1">Academic Bio / Mission Notes</label>
                <textarea
                  placeholder="Observe deep stars structures..."
                  value={bio}
                  rows={4}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs focus:outline-none focus:border-indigo-500 text-white italic"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 rounded-lg text-white font-bold transition flex items-center justify-center gap-1.5"
              >
                {saving ? "Aligning variables..." : "Verify and Update Bio"}
                <RefreshCw className={`w-3.5 h-3.5 ${saving ? "animate-spin" : ""}`} />
              </button>
            </form>
          </div>
        </div>

        {/* Right column: Certifications & Achievements (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Certifications Room Panel */}
          <div className="border border-slate-800 bg-slate-900/60 p-6 rounded-2xl space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3 select-none">
              <Award className="w-5 h-5 text-amber-500" />
              <h3 className="text-sm font-bold uppercase tracking-tight text-white">Academic micro-credentials room</h3>
            </div>

            <div className="space-y-6">
              {userProgress.certificates?.length === 0 && (
                <div className="text-center py-8 text-slate-500 space-y-2 select-none text-xs">
                  <BookOpen className="w-8 h-8 mx-auto text-slate-700 animate-pulse" />
                  <span>No micro-credentials issued yet. Earn certificates in the Academy Portal!</span>
                </div>
              )}

              {userProgress.certificates?.map((c: any) => (
                <div
                  key={c.id}
                  id={`certification-card-${c.id}`}
                  className="relative rounded-2xl border border-amber-900/60 bg-slate-950 p-6 text-center select-none shadow-lg shadow-yellow-950/10 overflow-hidden"
                >
                  {/* Astronomical backdrop */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500" />
                  <div className="absolute -top-16 -left-16 w-32 h-32 rounded-full bg-yellow-500/5 blur-3xl pointer-events-none" />
                  
                  <div className="space-y-4">
                    <div className="flex justify-center flex-col items-center gap-1">
                      <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/30">
                        <Award className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-mono text-amber-500/80 uppercase tracking-widest font-bold">International Space Council</span>
                    </div>

                    <div className="space-y-1 font-sans">
                      <h4 className="text-lg md:text-xl font-black text-slate-100 tracking-tight">{c.courseName.toUpperCase()}</h4>
                      <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                        This document certifies that scholar <span className="font-bold text-amber-400">@{c.userName}</span> has successfully parsed planetary orbital vectors, passed interactive certifications, and demonstrated exceptional astronomical tracking proficiency.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-900 pt-4 gap-4 text-[10px] font-mono text-slate-500">
                      <div className="text-left space-y-0.5">
                        <span className="block">ISSUED DATE: {new Date(c.issuedAt).toLocaleDateString()}</span>
                        <span className="block uppercase text-[8px] text-amber-500/70">CREDENTIAL ID: {c.id.toUpperCase()}</span>
                      </div>
                      <div className="flex gap-2">
                        {/* Printable Trigger */}
                        <button
                          onClick={() => handlePrintCert(c.id)}
                          className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:text-white transition flex items-center gap-1.5 text-[9px] uppercase tracking-wide cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5 text-slate-400" />
                          <span>Download printable PDF</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievement shelf widget */}
          <div className="border border-slate-800 bg-slate-900/60 p-6 rounded-2xl space-y-4 select-none">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Trophy className="w-5 h-5 text-indigo-400" />
              <h3 className="text-sm font-bold uppercase tracking-tight text-white">Scholar achievements showcase</h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {userProgress.achievements?.map((ach: any) => (
                <div
                  key={ach.id}
                  className={`border p-4 rounded-xl flex gap-3 text-left items-start translate-all ${ach.unlocked ? "bg-indigo-950/15 border-indigo-900/40 text-white" : "bg-slate-950/20 border-slate-900 text-slate-500"}`}
                >
                  <div className={`p-2 rounded-lg ${ach.unlocked ? "bg-indigo-900/30 text-indigo-400" : "bg-slate-900 text-slate-650"}`}>
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5 font-sans leading-relaxed">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-xs">{ach.title}</span>
                      {ach.unlocked && <CheckCircle className="w-3 h-3 text-emerald-400" />}
                    </div>
                    <p className="text-[10px] text-slate-400 leading-tight">{ach.description}</p>
                    {ach.unlockedAt && (
                      <span className="text-[9px] font-mono text-indigo-500 block">
                        UNLOCKED: {new Date(ach.unlockedAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Historical Observatory logs */}
          <div className="border border-slate-800 bg-slate-900/60 p-6 rounded-2xl space-y-4 select-none">
            <span className="text-xs font-bold uppercase text-slate-200 block border-b border-slate-800 pb-2">Academic logs activity</span>
            <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1 text-left">
              {userProgress.logs?.length === 0 && (
                <p className="text-center italic text-slate-500 text-[11px] py-4">No recent signals recorded.</p>
              )}
              {userProgress.logs?.slice().reverse().map((log: any, i: number) => (
                <div key={i} className="flex items-start justify-between bg-slate-950/50 p-2.5 border border-slate-850 rounded text-xs gap-4 font-mono">
                  <div className="space-y-0.5">
                    <span className="text-indigo-450 font-semibold block text-[10px] uppercase text-indigo-400">{log.action.toUpperCase()}</span>
                    <p className="text-[11px] text-slate-400 font-sans leading-tight">{log.details}</p>
                  </div>
                  <span className="text-[9px] text-slate-500 shrink-0">{new Date(log.timestamp).toLocaleTimeString()}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
