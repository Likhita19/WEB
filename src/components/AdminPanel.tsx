/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  ShieldAlert, RefreshCw, BarChart3, Users, Award, 
  BookOpen, Trash2, Check, CircleAlert, Terminal 
} from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { Profile } from "../types";

interface AdminPanelProps {
  user: Profile;
  onRefreshProgress: () => void;
}

export default function AdminPanel({ user, onRefreshProgress }: AdminPanelProps) {
  const [users, setUsers] = useState<Profile[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [msg, setMsg] = useState<string>("");

  useEffect(() => {
    fetchAdminAnalytics();
  }, []);

  const fetchAdminAnalytics = async () => {
    setLoading(true);
    setMsg("");
    try {
      const response = await fetch("/api/admin/analytics");
      const data = await response.json();
      if (response.ok) {
        setUsers(data.users || []);
        setAnalytics(data);
      } else {
        setMsg("Unauthorized workspace action.");
      }
    } catch (e) {
      setMsg("Analytics sync mismatch.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetSystem = async () => {
    const confirm = window.confirm("Security Alert! This will purge all profiles, custom bookmarks, certificate archives, and restore starter records. Proceed?");
    if (!confirm) return;

    setLoading(true);
    try {
      const response = await fetch("/api/admin/reset", { method: "POST" });
      if (response.ok) {
        setMsg("Database re-seeded successfully. Relog session or refresh.");
        fetchAdminAnalytics();
        onRefreshProgress();
      } else {
        setMsg("Reset action aborted.");
      }
    } catch (e) {
      setMsg("Connection error.");
    } finally {
      setLoading(false);
    }
  };

  // Convert stats to Recharts format
  const chartData = users.map((u) => ({
    name: u.username.slice(0, 10),
    XP: u.xp
  }));

  return (
    <div id="admin-root" className="max-w-6xl mx-auto px-4 py-8 font-sans space-y-8 select-none">
      
      {/* Admin Title banner */}
      <div id="admin-banner" className="border border-red-900/60 bg-red-950/20 p-5 rounded-2xl flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-8 h-8 text-red-500 animate-pulse" />
          <div className="text-left">
            <h2 className="text-base font-extrabold text-white tracking-tight uppercase">Admin Operations Deck</h2>
            <span className="text-[10px] text-slate-400 font-mono">SECTOR ACCREDITATION: @{user.username.toUpperCase()}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={fetchAdminAnalytics}
            disabled={loading}
            className="px-3 py-1.5 rounded-lg border border-slate-800 text-xs text-slate-300 hover:text-white flex items-center gap-1.5 transition cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Sync Stats</span>
          </button>
          
          <button
            onClick={handleResetSystem}
            disabled={loading}
            className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 font-bold text-xs text-white flex items-center gap-1.5 transition cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Purge Database</span>
          </button>
        </div>
      </div>

      {msg && (
        <div className="text-xs bg-red-950 border border-red-950 text-red-300 p-3 rounded-xl text-center font-mono">
          {msg}
        </div>
      )}

      {analytics && (
        <>
          {/* Numerical Analytics widgets */}
          <div id="admin-numbers-grid" className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
              <Users className="w-8 h-8 text-blue-400 shrink-0" />
              <div className="text-left font-sans">
                <span className="text-[10px] text-slate-500 uppercase block font-mono">Total Users</span>
                <span className="text-slate-100 text-lg font-black block">{analytics.totalUsers}</span>
              </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
              <Award className="w-8 h-8 text-amber-500 shrink-0" />
              <div className="text-left font-sans">
                <span className="text-[10px] text-slate-500 uppercase block font-mono">Certs Claimed</span>
                <span className="text-slate-100 text-lg font-black block">{analytics.totalCertificates}</span>
              </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-teal-400 shrink-0" />
              <div className="text-left font-sans">
                <span className="text-[10px] text-slate-500 uppercase block font-mono">Research Notes</span>
                <span className="text-slate-100 text-lg font-black block">{analytics.totalBookmarks}</span>
              </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
              <Terminal className="w-8 h-8 text-indigo-400 shrink-0" />
              <div className="text-left font-sans">
                <span className="text-[10px] text-slate-500 uppercase block font-mono">Audit Trails</span>
                <span className="text-slate-100 text-lg font-black block">{analytics.totalLogs}</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-12 gap-6">
            
            {/* Visual Charts (7 cols) */}
            <div className="md:col-span-7 bg-slate-900/45 p-5 border border-slate-800 rounded-xl space-y-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block">User Experience (XP) Dispersion Chart</span>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis dataKey="name" stroke="#475569" fontSize={10} />
                    <YAxis stroke="#475569" fontSize={10} />
                    <Tooltip contentStyle={{ backgroundColor: "#020208", borderColor: "#334155" }} />
                    <Bar dataKey="XP" fill="#ef4444" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Micro details panel (5 cols) */}
            <div className="md:col-span-5 bg-slate-900/45 p-5 border border-slate-800 rounded-xl space-y-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block">System Diagnostic Statuses</span>
              <div className="space-y-4 text-xs font-mono">
                <div className="flex items-center justify-between border-b border-slate-900 pb-1.5">
                  <span className="text-slate-500">Carrier Nodes Status:</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    <span>SECURE DIRECT</span>
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-900 pb-1.5">
                  <span className="text-slate-500">Gemini SDK Pipeline:</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    <span>CONNECTED TO FLASH 2.5</span>
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-900 pb-1.5">
                  <span className="text-slate-500">Database Engine type:</span>
                  <span className="text-slate-200">Local DB Storage Sync</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Space Telemetry Proxy:</span>
                  <span className="text-emerald-400">OPERATIONAL</span>
                </div>
              </div>
            </div>

          </div>

          {/* Core users list */}
          <div className="bg-slate-900/45 p-5 border border-slate-800 rounded-xl space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 block">Scholar Profiles Enlist</span>
            <div className="overflow-x-auto text-xs text-left">
              <table className="w-full font-sans text-slate-300 text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-500 font-mono text-[10px]">
                    <th className="pb-2">User Index</th>
                    <th className="pb-2">Scholar Username</th>
                    <th className="pb-2">Auth Email</th>
                    <th className="pb-2">XP Score</th>
                    <th className="pb-2">Rank index</th>
                    <th className="pb-2">System Role</th>
                    <th className="pb-2">Enlist Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-800/20 text-slate-350">
                      <td className="py-2.5 font-mono text-[10px] text-slate-500">{u.id.slice(0, 8)}</td>
                      <td className="py-2.5 font-bold text-white">@{u.username}</td>
                      <td className="py-2.5 font-mono">{u.email}</td>
                      <td className="py-2.5 font-bold text-red-400">{u.xp} XP</td>
                      <td className="py-2.5 font-mono uppercase text-[9px] text-slate-400 font-bold">{u.rank}</td>
                      <td className="py-2.5">
                        <span className={`px-1.5 py-0.5 rounded font-mono text-[9px] ${u.role === "admin" ? "bg-red-950 text-red-400" : "bg-slate-950 text-slate-400"}`}>
                          {u.role.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-2.5 font-mono text-slate-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

    </div>
  );
}
