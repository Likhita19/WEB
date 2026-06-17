/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Compass, Microscope, Sparkles, Send, Bookmark, Trash2, 
  RefreshCw, Globe2, Wind, ShieldAlert, Rocket, Image, Orbit, ChartSpline
} from "lucide-react";
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, 
  LineChart, Line 
} from "recharts";
import { Profile, CelestialObject, ResearchBookmark } from "../types";

interface ResearchDashboardProps {
  user: Profile;
  celestialObjects: CelestialObject[];
  userProgress: any;
  onRefreshProgress: () => void;
  onSelectCelestial: (obj: CelestialObject) => void;
  activeSelectedObject: CelestialObject | null;
}

export default function ResearchDashboard({
  user,
  celestialObjects,
  userProgress,
  onRefreshProgress,
  onSelectCelestial,
  activeSelectedObject
}: ResearchDashboardProps) {
  const selectedObj = activeSelectedObject || celestialObjects[0];

  // Learning states
  const [activeResearchIndex, setActiveResearchIndex] = useState<number>(0);
  const [bookmarkNote, setBookmarkNote] = useState<string>("");
  const [activeRealtimeTab, setActiveRealtimeTab] = useState<"apod" | "iss" | "mars" | "neo" | "launches">("apod");

  // Real-time API states
  const [apodData, setApodData] = useState<any>(null);
  const [issData, setIssData] = useState<any>(null);
  const [marsData, setMarsData] = useState<any>(null);
  const [neoData, setNeoData] = useState<any>(null);
  const [launches, setLaunches] = useState<any[]>([]);
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  // AI Discussion States
  const [chatInput, setChatInput] = useState<string>("");
  const [chatHistory, setChatHistory] = useState<{ role: "user" | "nova"; text: string }[]>([]);
  const [aiLoading, setAiLoading] = useState<boolean>(false);

  useEffect(() => {
    setChatHistory([
      { role: "nova", text: `Academic login confirmed. I am NOVA Research Assistant. Accessing the physical parameters, composition grids, and orbital mechanics of ${selectedObj.name}. Pose your questions concerning magneto-dynamics, fluid core pressures, or space science observations.` }
    ]);
    setActiveResearchIndex(0);
    setBookmarkNote("");
  }, [selectedObj]);

  // Load of Space feeds
  useEffect(() => {
    fetchSpaceFeeds();
    const interval = setInterval(() => {
      // Periodic tracking updates for ISS
      if (activeRealtimeTab === "iss") {
        fetchISSTrack();
      }
    }, 7000);
    return () => clearInterval(interval);
  }, [activeRealtimeTab]);

  const fetchSpaceFeeds = async () => {
    setApiLoading(true);
    try {
      if (activeRealtimeTab === "apod") {
        const r = await fetch("/api/space/apod");
        setApodData(await r.json());
      } else if (activeRealtimeTab === "iss") {
        await fetchISSTrack();
      } else if (activeRealtimeTab === "mars") {
        const r = await fetch("/api/space/mars-weather");
        setMarsData(await r.json());
      } else if (activeRealtimeTab === "neo") {
        const r = await fetch("/api/space/neo");
        setNeoData(await r.json());
      } else if (activeRealtimeTab === "launches") {
        const r = await fetch("/api/space/launches");
        setLaunches(await r.json());
      }
    } catch (e) {
      console.error("Failed loading space feeds:", e);
    } finally {
      setApiLoading(false);
    }
  };

  const fetchISSTrack = async () => {
    try {
      const r = await fetch("/api/space/iss");
      setIssData(await r.json());
    } catch (e) {
      console.error(e);
    }
  };

  // Bookmark Chapter
  const handleSaveBookmark = async () => {
    try {
      const response = await fetch("/api/bookmarks/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          objectId: selectedObj.id,
          chapterIndex: activeResearchIndex,
          note: bookmarkNote || `Saved research on Chapter ${activeResearchIndex + 1}`
        })
      });
      if (response.ok) {
        alert("Research chapter bookmarked in your Research Library!");
        setBookmarkNote("");
        onRefreshProgress();
      }
    } catch (e) {
      alert("Bookmark save failed.");
    }
  };

  const handleDeleteBookmark = async (bookmark: ResearchBookmark) => {
    try {
      const response = await fetch(`/api/bookmarks/${user.id}/${bookmark.objectId}/${bookmark.chapterIndex}`, {
        method: "DELETE"
      });
      if (response.ok) {
        onRefreshProgress();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Research chat with Gemini NOVA
  const handleSendResearchChat = async (e?: React.FormEvent, triggerPrompt?: string) => {
    if (e) e.preventDefault();
    const query = triggerPrompt || chatInput;
    if (!query.trim()) return;

    setChatHistory((prev) => [...prev, { role: "user", text: query }]);
    setChatInput("");
    setAiLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          portal: "research",
          message: query,
          objectId: selectedObj.id
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error();
      setChatHistory((prev) => [...prev, { role: "nova", text: data.response }]);
    } catch (err) {
      setChatHistory((prev) => [...prev, { role: "nova", text: "SIGNAL SHEDDING: Relativistic gravitational shear blocked packet transmissions. Re-aligning telemetry." }]);
    } finally {
      setAiLoading(false);
      onRefreshProgress();
    }
  };

  return (
    <div id="research-root" className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto px-4 py-6 font-sans">
      
      {/* LEFT COLUMN: Celestial Station Selectors & Data Sheets (8 cols) */}
      <div id="research-left" className="lg:col-span-8 space-y-6">
        
        {/* Advanced Station scroller */}
        <div id="station-scroller" className="border border-slate-900 bg-slate-950/40 p-4 rounded-xl flex items-center gap-3 overflow-x-auto select-none scrollbar-thin">
          <span className="text-xs uppercase font-mono font-bold text-amber-400 shrink-0">STELLAR CHANNELS:</span>
          {celestialObjects.map((obj) => (
            <button
              key={obj.id}
              onClick={() => onSelectCelestial(obj)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold tracking-tight transition cursor-pointer ${selectedObj.id === obj.id ? "bg-amber-500 text-slate-950" : "bg-slate-900 text-slate-400 hover:text-white"}`}
            >
              {obj.name.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Selected Body Core Stats Grid */}
        <div id="research-specs-grid" className="border border-slate-800 bg-slate-900/40 p-6 rounded-2xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 right-0 w-64 h-64 bg-radial-gradient from-amber-500/5 to-transparent blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-[9px] uppercase font-mono text-amber-500 font-semibold bg-amber-900/25 px-2 py-0.5 rounded">ADVANCED RESEARCH METRICS</span>
              <h2 className="text-2xl font-bold text-white mt-1">{selectedObj.name} astrophysics dossier</h2>
            </div>
          </div>

          {/* Physical specs lists */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 font-mono text-[11px]">
            <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-500 uppercase block">CORE MASS</span>
              <span className="text-slate-200 block font-semibold mt-0.5">{selectedObj.research.physicalSpecs.mass}</span>
            </div>
            <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-500 uppercase block">RADIUS</span>
              <span className="text-slate-200 block font-semibold mt-0.5">{selectedObj.research.physicalSpecs.radius}</span>
            </div>
            <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-500 uppercase block">ESCAPE VELOCITY</span>
              <span className="text-slate-200 block font-semibold mt-0.5">{selectedObj.research.physicalSpecs.escapeVelocity}</span>
            </div>
            <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-500 uppercase block">SEMI-MAJOR AXIS</span>
              <span className="text-slate-200 block font-semibold mt-0.5">{selectedObj.research.orbitalMechanics.semiMajorAxis}</span>
            </div>
            <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-500 uppercase block">ECCENTRICITY VECTOR</span>
              <span className="text-slate-200 block font-semibold mt-0.5">{selectedObj.research.orbitalMechanics.eccentricity}</span>
            </div>
            <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-500 uppercase block">ORBITAL PERIOD</span>
              <span className="text-slate-200 block font-semibold mt-0.5">{selectedObj.research.orbitalMechanics.orbitalPeriod}</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            
            {/* Chemical composition with Recharts */}
            <div className="bg-slate-950/65 p-4 rounded-xl border border-slate-850 space-y-3">
              <span className="text-[10px] uppercase font-mono font-bold text-amber-500 block">CHEMICAL CONSTITUENTS (PERCENTAGE %)</span>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={selectedObj.research.composition} layout="vertical">
                    <XAxis type="number" stroke="#475569" fontSize={10} domain={[0, 100]} />
                    <YAxis dataKey="Name" type="category" stroke="#475569" fontSize={10} width={80} />
                    <Tooltip contentStyle={{ backgroundColor: "#020208", borderColor: "#334155", color: "#e2e8f0" }} />
                    <Bar dataKey="Percentage" fill="#d97706" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Unsolved Research queries & theoretical modeling */}
            <div className="bg-slate-950/65 p-4 rounded-xl border border-slate-850 space-y-3 text-xs">
              <span className="text-[10px] uppercase font-mono font-bold text-amber-500 block">UNSOLVED ASTROPHYSICS PLOTS</span>
              <ul className="space-y-2 text-slate-300 font-sans list-disc pl-4 text-[11px] leading-relaxed">
                {selectedObj.research.unsolvedQuestions.map((q, idx) => (
                  <li key={idx}>"{q}"</li>
                ))}
              </ul>
              
              <span className="text-[10px] uppercase font-mono font-bold text-slate-500 block pt-1">CURRENT SYSTEMS MODELS</span>
              <div className="flex flex-wrap gap-1">
                {selectedObj.research.currentModels.map((m, i) => (
                  <span key={i} className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[9px] font-mono text-slate-400">
                    {m}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* 10 Advanced Research Chapters Panel */}
        <div id="research-chapters" className="border border-slate-800 bg-slate-900/60 p-6 rounded-2xl space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-800 pb-3 gap-2 select-none">
            <span className="text-sm font-bold uppercase text-slate-200">10-Chapter Academic Dossier</span>
            <div className="flex flex-wrap gap-1.5 max-w-md">
              {selectedObj.research.chapters.map((ch, idx) => (
                <button
                  key={ch.id}
                  onClick={() => setActiveResearchIndex(idx)}
                  className={`px-2 py-0.5 rounded font-mono text-[10px] border transition ${activeResearchIndex === idx ? "bg-amber-500 border-amber-500 text-slate-950 font-bold" : "bg-slate-950 border-slate-850 text-slate-400 hover:text-white"}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-850 space-y-3 text-left">
            <h4 className="text-xs uppercase font-mono text-amber-500 font-semibold">
              Section {activeResearchIndex + 1}: {selectedObj.research.chapters[activeResearchIndex].title}
            </h4>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-sans font-light">
              {selectedObj.research.chapters[activeResearchIndex].content}
            </p>
          </div>

          {/* Research notes and Save functionality */}
          <div className="bg-slate-950/30 border border-slate-850 p-4 rounded-xl space-y-3 font-sans text-xs">
            <span className="text-[10px] uppercase font-mono font-semibold text-slate-400 block mb-1">Dossier Annotation / Research Notes</span>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type your notes here (e.g., Spectrochemistry models fit perfectly)..."
                value={bookmarkNote}
                onChange={(e) => setBookmarkNote(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white uppercase font-mono"
              />
              <button
                onClick={handleSaveBookmark}
                className="py-1 px-4 bg-amber-600 hover:bg-amber-500 rounded-lg text-slate-950 font-bold transition flex items-center gap-1 text-xs shrink-0"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>SAVE BOOKMARK</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tabbed Space Feeds Live Terminal Console */}
        <div id="realtime-telescope-console" className="border border-slate-800 bg-slate-900/60 p-6 rounded-2xl space-y-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-800 pb-3 gap-2">
            <div className="flex items-center gap-2">
              <Orbit className="w-5 h-5 text-amber-400 animate-spin-slow" />
              <h3 className="text-xs font-bold uppercase text-slate-200">Deep Space Feeds Console</h3>
            </div>
            
            {/* Tabs selectors */}
            <div className="flex flex-wrap gap-1 bg-slate-950 p-1 rounded-lg border border-slate-850 text-[10px] font-mono">
              <button
                onClick={() => setActiveRealtimeTab("apod")}
                className={`px-2 py-1 rounded transition ${activeRealtimeTab === "apod" ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"}`}
              >
                <Image className="w-3 h-3 inline mr-1" />
                APOD
              </button>
              <button
                onClick={() => setActiveRealtimeTab("iss")}
                className={`px-2 py-1 rounded transition ${activeRealtimeTab === "iss" ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"}`}
              >
                <Globe2 className="w-3 h-3 inline mr-1" />
                ISS TRACK
              </button>
              <button
                onClick={() => setActiveRealtimeTab("mars")}
                className={`px-2 py-1 rounded transition ${activeRealtimeTab === "mars" ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"}`}
              >
                <Wind className="w-3 h-3 inline mr-1" />
                MARS SOL
              </button>
              <button
                onClick={() => setActiveRealtimeTab("neo")}
                className={`px-2 py-1 rounded transition ${activeRealtimeTab === "neo" ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"}`}
              >
                <ShieldAlert className="w-3 h-3 inline mr-1" />
                NEO ALERTS
              </button>
              <button
                onClick={() => setActiveRealtimeTab("launches")}
                className={`px-2 py-1 rounded transition ${activeRealtimeTab === "launches" ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"}`}
              >
                <Rocket className="w-3 h-3 inline mr-1" />
                LAUNCHES
              </button>
            </div>
          </div>

          <div className="bg-slate-950 rounded-xl p-4 border border-slate-850 min-h-[220px] flex flex-col justify-center relative">
            {apiLoading && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-950/80 rounded-xl">
                <RefreshCw className="w-8 h-8 animate-spin text-amber-500" />
              </div>
            )}

            {/* TAB 1: NASA APOD */}
            {activeRealtimeTab === "apod" && apodData && (
              <div className="space-y-4 text-xs font-sans">
                <div className="flex flex-col md:flex-row gap-4 items-center">
                  <img
                    src={apodData.url}
                    alt={apodData.title}
                    referrerPolicy="no-referrer"
                    className="w-full md:w-48 h-32 object-cover rounded-lg border border-slate-800 shrink-0"
                  />
                  <div className="space-y-1.5 text-left">
                    <span className="text-[10px] uppercase font-mono text-amber-400 bg-amber-900/10 px-2 py-0.5 rounded mr-2">{apodData.date}</span>
                    <h4 className="text-sm font-bold text-white font-sans">{apodData.title}</h4>
                    <p className="text-slate-400 text-[11px] leading-relaxed line-clamp-3">{apodData.explanation}</p>
                    <span className="text-[10px] text-slate-500 block font-mono">CREDIT: {apodData.copyright || "Public domain NASA"}</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: ISS Orbit tracking vectors */}
            {activeRealtimeTab === "iss" && issData && (
              <div className="grid md:grid-cols-2 gap-4 text-left font-mono text-[11px] items-center">
                <div className="space-y-2 bg-slate-900/50 p-4 border border-slate-800 rounded-lg">
                  <span className="text-[10px] text-amber-500 uppercase block font-bold">Space Station Vectors</span>
                  <div className="flex justify-between border-b border-slate-900 py-1">
                    <span className="text-slate-500">LATITUDE:</span>
                    <span className="text-white font-semibold">{issData.latitude?.toFixed(4)}° N/S</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-900 py-1">
                    <span className="text-slate-500">LONGITUDE:</span>
                    <span className="text-white font-semibold">{issData.longitude?.toFixed(4)}° E/W</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-900 py-1">
                    <span className="text-slate-500">ORBITAL SPEED:</span>
                    <span className="text-white font-semibold">{issData.velocity?.toFixed(1)} km/h</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">ALTITUDE:</span>
                    <span className="text-white font-semibold">{issData.altitude?.toFixed(1)} km</span>
                  </div>
                </div>

                <div className="space-y-1 bg-slate-900/50 p-4 border border-slate-850 rounded-lg">
                  <span className="text-[10px] text-slate-500 uppercase block">OVERHEAD REGISTRATION</span>
                  <span className="text-white text-sm font-bold block">{issData.country || "International Space Waters"}</span>
                  <div className="w-full h-8 flex items-center justify-center bg-slate-950 border border-slate-800 rounded mt-3 text-[10px] text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-ping mr-2" />
                    <span>Real-time ISS orbital coordinates synced.</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Mars Sol Senses */}
            {activeRealtimeTab === "mars" && marsData && (
              <div className="grid md:grid-cols-3 gap-4 text-left font-mono text-[11px]">
                <div className="bg-slate-900/50 p-3 border border-slate-850 rounded-lg flex flex-col justify-between">
                  <div>
                    <span className="text-slate-500 block uppercase">ROVER STATION SOL</span>
                    <span className="text-white text-lg font-bold block">SOL {marsData.sol}</span>
                  </div>
                  <span className="text-[10px] text-slate-400">{marsData.terrestrialDate}</span>
                </div>

                <div className="bg-slate-900/50 p-3 border border-slate-850 rounded-lg space-y-1.5">
                  <span className="text-slate-500 block uppercase">AMPLITUDES</span>
                  <div className="flex justify-between">
                    <span className="text-slate-400">MAX PRESSURE:</span>
                    <span className="text-white font-semibold">{marsData.pressure} Pa</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">MAX SPEED:</span>
                    <span className="text-white font-semibold">{marsData.windSpeed} km/h</span>
                  </div>
                  <div className="flex justify-between text-yellow-500 font-semibold text-[10px]">
                    <span>UV THRESHOLD:</span>
                    <span>{marsData.uvIndex}</span>
                  </div>
                </div>

                <div className="bg-slate-900/50 p-3 border border-slate-850 rounded-lg space-y-2">
                  <span className="text-slate-500 block uppercase text-[10px]">TEMPERATURES RANGE</span>
                  <div className="flex items-center justify-between text-xs font-bold font-sans">
                    <span className="text-blue-400">{marsData.minTemp}°C</span>
                    <span className="text-slate-500 font-mono text-[10px]">TO</span>
                    <span className="text-red-400">{marsData.maxTemp}°C</span>
                  </div>
                  <span className="text-[9px] uppercase font-mono text-slate-400 block select-none bg-slate-950 text-center rounded py-0.5">Atmosphere: {marsData.atmosphere}</span>
                </div>
              </div>
            )}

            {/* TAB 4: Near Earth Asteroids Alert */}
            {activeRealtimeTab === "neo" && neoData && (
              <div className="space-y-3 text-left font-mono text-[11px]">
                <span className="text-[9px] uppercase font-bold text-amber-500 bg-amber-950 border border-amber-900/40 px-2 py-0.5 rounded">
                  ASTEROID THREAT INDEX RADAR
                </span>
                <div className="overflow-x-auto">
                  <table className="w-full text-[10px] text-slate-350">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-500">
                        <th className="pb-1.5 text-left uppercase">Asteroid Catalog</th>
                        <th className="pb-1.5 text-left uppercase">Diameter</th>
                        <th className="pb-1.5 text-left uppercase">Rel Velocity</th>
                        <th className="pb-1.5 text-left uppercase">Distance</th>
                        <th className="pb-1.5 text-left uppercase">Impact Hazard</th>
                      </tr>
                    </thead>
                    <tbody>
                      {((Object.values(neoData.near_earth_objects || {})[0] || []) as any[]).slice(0, 3).map((item: any, i: number) => (
                        <tr key={i} className="border-b border-slate-900 last:border-0 hover:bg-slate-900/40">
                          <td className="py-2 text-white font-bold">{item.name}</td>
                          <td className="py-2">{item.diameter || "250m"}</td>
                          <td className="py-2">{item.velocity || "32,100 km/h"}</td>
                          <td className="py-2">{item.distance || "3.2m km"}</td>
                          <td className="py-2">
                            <span className={`px-1.5 py-0.2 rounded font-bold text-[9px] ${item.hazardous ? "bg-red-950/80 text-red-400 border border-red-900/40" : "bg-green-950/80 text-green-400 border border-green-900/40"}`}>
                              {item.hazardous ? "DANGEROUS" : "NONE"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 5: Live Rocket Launches schedule */}
            {activeRealtimeTab === "launches" && launches && (
              <div className="space-y-2 text-left font-sans text-xs">
                <span className="text-[9px] uppercase font-mono font-bold text-amber-400 block mb-1">Upcoming Orbital Flight Schedules</span>
                <div className="grid md:grid-cols-2 gap-3">
                  {launches.slice(0, 4).map((l, i) => (
                    <div key={i} className="bg-slate-900/50 p-2.5 rounded border border-slate-800 flex justify-between items-start">
                      <div className="space-y-0.5">
                        <h5 className="font-bold text-slate-200">{l.mission}</h5>
                        <p className="text-[11px] text-slate-400">{l.rocket} • {l.company}</p>
                        <p className="text-[10px] text-slate-500 font-mono">Launchpad: {l.pad}</p>
                      </div>
                      <div className="text-right">
                        <span className="px-1.5 py-0.5 rounded bg-amber-900/20 border border-amber-800/45 text-amber-400 text-[10px] uppercase font-mono font-bold">{l.status}</span>
                        <span className="text-[10px] text-slate-400 block font-mono mt-1">{l.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: AI assistant & research bookmarks list (4 cols) */}
      <div id="research-right" className="lg:col-span-4 space-y-6">
        
        {/* Research NOVA AI Assistant styled exactly from theme */}
        <div id="academic-mentor-assistant" className="bg-black/40 border border-white/10 rounded-3xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-white/10 bg-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs font-black uppercase tracking-widest text-white font-display">NOVA AI Mentor</span>
            </div>
            <div className="text-[10px] text-slate-500 font-mono">v2.4.0-Stable</div>
          </div>

          {/* Interactive chats display */}
          <div className="flex-grow p-4 h-[280px] overflow-y-auto space-y-4 text-xs">
            {chatHistory.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-6 h-6 rounded flex-shrink-0 flex items-center justify-center text-[10px] font-bold ${m.role === "user" ? "bg-slate-750 text-white" : "bg-purple-650 text-white italic font-serif"}`}>
                  {m.role === "user" ? user.username.slice(0, 2).toUpperCase() : "N"}
                </div>
                <div className={`p-3 rounded-2xl border flex-1 text-left ${m.role === "user" ? "bg-purple-600/10 border-purple-500/20 text-purple-100 rounded-tr-none" : "bg-white/5 border-white/5 text-slate-300 rounded-tl-none"}`}>
                  <p className="whitespace-pre-line leading-relaxed text-[11px] font-sans">{m.text}</p>
                </div>
              </div>
            ))}
            {aiLoading && (
              <div className="flex gap-2 text-slate-550 animate-pulse">
                <div className="w-6 h-6 rounded bg-purple-600/30 flex-shrink-0 flex items-center justify-center text-[10px] font-bold">N</div>
                <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none border border-white/5 text-slate-400 text-[10px] flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Decoding telemetry...</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick advanced queries prompts */}
          <div className="px-4 pb-1 pt-2 flex flex-wrap gap-1.5">
            <button
              onClick={() => handleSendResearchChat(undefined, "Solve Schwarzschild gravitational radius core Sgr A*")}
              className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[9px] text-orange-400 transition cursor-pointer font-mono"
            >
              "Schwarzschild limits"
            </button>
            <button
              onClick={() => handleSendResearchChat(undefined, "Verify helium rain convective warmth of Saturn")}
              className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[9px] text-purple-400 transition cursor-pointer font-mono"
            >
              "Helium Rain cycles"
            </button>
          </div>

          {/* Typing dock */}
          <form onSubmit={handleSendResearchChat} className="p-4 bg-black/40 border-t border-white/10">
            <div className="relative">
              <input
                type="text"
                required
                disabled={aiLoading}
                placeholder="Ask NOVA about the cosmos..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="w-full bg-white/5 border border-white/20 rounded-xl py-3 px-4 text-xs focus:outline-none focus:border-blue-500/50 pr-12 text-white"
              />
              <button
                type="submit"
                disabled={aiLoading}
                className="absolute right-2 top-1.5 bottom-1.5 px-3 bg-amber-500 hover:bg-amber-400 rounded-lg text-slate-950 font-black uppercase transition cursor-pointer animate-pulse"
              >
                Send
              </button>
            </div>
          </form>
        </div>

        {/* Saved Research Library (Bookmarks Room) */}
        <div id="saved-bookmarks-library" className="border border-slate-800 bg-slate-900/40 p-5 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2">
              <Microscope className="w-4 h-4 text-amber-500" />
              <h3 className="text-xs font-bold uppercase text-slate-200">Research Saved Notes</h3>
            </div>
            <span className="text-[10px] font-mono text-slate-500 font-semibold">{userProgress.bookmarks?.length || 0} SAVED</span>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {userProgress.bookmarks?.length === 0 && (
              <div className="text-center py-6 text-slate-500 text-[11px] italic">
                Saved notebook empty. Bookmark chapters to analyze notes.
              </div>
            )}
            {userProgress.bookmarks?.map((b: ResearchBookmark, i: number) => {
              const body = celestialObjects.find(o => o.id === b.objectId);
              return (
                <div key={i} className="bg-slate-950/65 border border-slate-850 p-3 rounded-lg space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-250 text-xs font-mono">{body?.name.toUpperCase() || b.objectId.toUpperCase()}</span>
                    <button
                      onClick={() => handleDeleteBookmark(b)}
                      className="p-1 text-slate-500 hover:text-rose-400 hover:bg-rose-950/20 rounded transition"
                      title="Delete Bookmark note"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono">
                    BOOKMARKED: EXP SECTION {b.chapterIndex + 1}
                  </div>
                  {b.note && (
                    <p className="bg-slate-900/60 p-2 border border-slate-850 rounded italic text-slate-300 font-sans text-[11px] leading-relaxed">
                      "{b.note}"
                    </p>
                  )}
                  <span className="text-[9px] text-slate-500 text-right block font-mono">ADDED: {new Date(b.savedAt).toLocaleDateString()}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
