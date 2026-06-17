/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Profile, PortalType, CelestialObject } from "./types";
import { CELESTIAL_OBJECTS } from "./data/celestial";
import CanvasUniverse from "./components/CanvasUniverse";
import PortalSelection from "./components/PortalSelection";
import Navbar from "./components/Navbar";
import AcademyDashboard from "./components/AcademyDashboard";
import ResearchDashboard from "./components/ResearchDashboard";
import ProfileView from "./components/ProfileView";
import AdminPanel from "./components/AdminPanel";
import AuthModal from "./components/AuthModal";
import { Orbit, Compass, User, RefreshCw, Volume2, VolumeX } from "lucide-react";

export default function App() {
  // Authentication & Navigation
  const [user, setUser] = useState<Profile | null>(null);
  const [portal, setPortal] = useState<PortalType>("academy");
  const [activeView, setActiveView] = useState<"landing" | "dashboard" | "profile" | "admin">("landing");
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [ambientAudio, setAmbientAudio] = useState<boolean>(false);

  // Loaded user progress records
  const [userProgress, setUserProgress] = useState<any>({
    progress: [],
    missions: [],
    achievements: [],
    bookmarks: [],
    certificates: [],
    logs: []
  });

  // Active highlighted celestial item
  const [selectedCelestial, setSelectedCelestial] = useState<CelestialObject | null>(null);
  const [loadingProgress, setLoadingProgress] = useState<boolean>(false);

  // Restore session or seed Cadet login on first load
  useEffect(() => {
    const savedUser = localStorage.getItem("subspace_scholar");
    if (savedUser) {
      try {
        const decompressed = JSON.parse(savedUser);
        setUser(decompressed);
        fetchProgress(decompressed.id);
        setActiveView("dashboard");
      } catch (e) {
        // Fallback
      }
    }
  }, []);

  // Sync user object to local state when modified
  const handleAuthSuccess = (authenticatedUser: Profile) => {
    setUser(authenticatedUser);
    localStorage.setItem("subspace_scholar", JSON.stringify(authenticatedUser));
    fetchProgress(authenticatedUser.id);
    setShowAuthModal(false);
    setActiveView("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("subspace_scholar");
    setUserProgress({
      progress: [],
      missions: [],
      achievements: [],
      bookmarks: [],
      certificates: [],
      logs: []
    });
    setActiveView("landing");
  };

  const fetchProgress = async (userId: string) => {
    setLoadingProgress(true);
    try {
      const response = await fetch(`/api/profile/${userId}`);
      if (response.ok) {
        const data = await response.json();
        setUserProgress(data);
        // Sync parent user credentials (e.g. XP gains and streak counts)
        if (data.profile) {
          setUser(data.profile);
          localStorage.setItem("subspace_scholar", JSON.stringify(data.profile));
        }
      }
    } catch (e) {
      console.error("Telemetry fetch error:", e);
    } finally {
      setLoadingProgress(false);
    }
  };

  // Triggered helper on state edits
  const handleRefreshProgress = () => {
    if (user) {
      fetchProgress(user.id);
    }
  };

  // Pre-seed demo observer to let users inspect screens instantly
  const handleEnterPortalDemo = (selectedPortal: PortalType) => {
    setPortal(selectedPortal);
    if (!user) {
      // Trigger a soft prompt explaining or logging them in instantly with a custom demo Kepler Profile!
      const demoConfirm = window.confirm(
        "To sync certifications and log your chapters read history, you must be logged in. Would you like to enter as guest explorer Cadet Kepler?"
      );
      if (demoConfirm) {
        handleTriggerGuestLogin(selectedPortal);
      } else {
        setShowAuthModal(true);
      }
    } else {
      setActiveView("dashboard");
    }
  };

  const handleTriggerGuestLogin = async (selectedPortal: PortalType) => {
    try {
      // Sign in or create Cadet Kepler instantly
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "kepler@navigator.org",
          username: "CadetKepler",
          password: "spaceobserverpassword123",
          portalPreference: selectedPortal
        })
      });
      const data = await response.json();
      
      if (response.ok) {
        handleAuthSuccess(data.user);
      } else {
        // Fallback email key sign in
        const retryResponse = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: "kepler@navigator.org", type: "email", password: "spaceobserverpassword123" })
        });
        const retryData = await retryResponse.json();
        if (retryResponse.ok) {
          handleAuthSuccess(retryData.user);
        }
      }
    } catch (e) {
      alert("Error spinning up demo explorer Cadet Kepler.");
    }
  };

  return (
    <div id="application-entry" className="min-h-screen bg-[#02040a] text-slate-200 flex flex-col font-sans transition-colors duration-300 antialiased relative">
      
      {/* Nebula Background Effects on Dashboard view as well */}
      <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full" style={{ background: "radial-gradient(circle, rgba(63,94,251,0.45) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full" style={{ background: "radial-gradient(circle, rgba(252,70,107,0.2) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] rounded-full" style={{ background: "radial-gradient(circle, rgba(147,51,234,0.3) 0%, transparent 70%)", filter: "blur(60px)" }} />
      </div>
      
      {/* Immersive sound feedback node */}
      <div id="ambient-synth-node" className="fixed bottom-4 left-4 z-50">
        <button
          onClick={() => {
            setAmbientAudio(!ambientAudio);
            if (!ambientAudio) {
              const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
              const osc = audioCtx.createOscillator();
              const gain = audioCtx.createGain();
              osc.type = "triangle";
              osc.frequency.setValueAtTime(80, audioCtx.currentTime); // Low space rumble frequency
              gain.gain.setValueAtTime(0.02, audioCtx.currentTime);
              osc.connect(gain);
              gain.connect(audioCtx.destination);
              osc.start();
              setTimeout(() => osc.stop(), 2500); // Quick space pulse frequency trigger!
            }
          }}
          className="p-2 rounded-full bg-slate-900/80 backdrop-blur border border-slate-800 text-slate-400 hover:text-white transition shadow-lg text-[10px] flex items-center gap-1.5 font-mono cursor-pointer"
          title="Play space synth pulse"
        >
          {ambientAudio ? <Volume2 className="w-3.5 h-3.5 text-blue-400" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span>{ambientAudio ? "SIGNAL STATIC" : "TEST TRANQUIL PULSE"}</span>
        </button>
      </div>

      {/* VIEW 1: GATEWAY LANIDING PAGE */}
      {activeView === "landing" && (
        <PortalSelection
          onSelectPortal={handleEnterPortalDemo}
          triggerAuth={() => setShowAuthModal(true)}
          userLoggedIn={!!user}
        />
      )}

      {/* PORTALS INTERFACE SHELL FOR AUTHENTICATED USERS */}
      {activeView !== "landing" && user && (
        <div id="portals-interactive-frame" className="min-h-screen flex flex-col relative">
          
          {/* Header navigation bar */}
          <Navbar
            user={user}
            portal={portal}
            onChangePortal={(p) => setPortal(p)}
            onLogout={handleLogout}
            onNavigateTo={(dest) => {
              if (dest === "landing") handleLogout();
              else setActiveView(dest);
            }}
            activeView={activeView}
          />

          {/* Subheader context indicator */}
          <div id="portal-radar-strip" className="bg-slate-950/80 border-b border-slate-900 py-2 px-4 flex items-center justify-between text-[11px] font-mono text-slate-500">
            <div className="flex items-center gap-2">
              <Compass className={`w-3.5 h-3.5 animate-pulse ${portal === "academy" ? "text-blue-500" : "text-amber-500"}`} />
              <span className="uppercase">
                CURRICULUM GATE: {portal.toUpperCase()} PORTAL
              </span>
            </div>
            {loadingProgress && (
              <span className="flex items-center gap-1 text-[10px] text-indigo-400 animate-pulse">
                <RefreshCw className="w-3 h-3 animate-spin" />
                <span>Hydrating progress maps...</span>
              </span>
            )}
          </div>

          <main id="portals-primary-viewport" className="flex-1 pb-16 relative z-10">
            
            {/* Display full 3D radar selection canvas inside active dashboard views */}
            {activeView === "dashboard" && (
              <section id="interactive-astronomical-radar" className="max-w-7xl mx-auto px-4 pt-6">
                <div className="mb-4 text-left">
                  <h3 className="text-xs uppercase font-mono font-bold tracking-widest text-slate-550 flex items-center gap-2">
                    <Orbit className="w-4 h-4 text-indigo-500 animate-spin-slow" />
                    <span>Interactive Solar Radar</span>
                  </h3>
                  <p className="text-xs text-slate-500 font-sans mt-0.5">Drag to move cameras. Select planets to display academic/research portfolios below.</p>
                </div>

                <CanvasUniverse
                  celestialObjects={CELESTIAL_OBJECTS}
                  selectedObject={selectedCelestial}
                  onSelectObject={(obj) => setSelectedCelestial(obj)}
                />
              </section>
            )}

            {/* ROUTED PORTLET VIEWS */}
            {activeView === "dashboard" && portal === "academy" && (
              <AcademyDashboard
                user={user}
                celestialObjects={CELESTIAL_OBJECTS}
                userProgress={userProgress}
                onRefreshProgress={handleRefreshProgress}
                onSelectCelestial={(obj) => setSelectedCelestial(obj)}
                activeSelectedObject={selectedCelestial}
              />
            )}

            {activeView === "dashboard" && portal === "research" && (
              <ResearchDashboard
                user={user}
                celestialObjects={CELESTIAL_OBJECTS}
                userProgress={userProgress}
                onRefreshProgress={handleRefreshProgress}
                onSelectCelestial={(obj) => setSelectedCelestial(obj)}
                activeSelectedObject={selectedCelestial}
              />
            )}

            {activeView === "profile" && (
              <ProfileView
                user={user}
                userProgress={userProgress}
                onRefreshProgress={handleRefreshProgress}
              />
            )}

            {activeView === "admin" && user.role === "admin" && (
              <AdminPanel
                user={user}
                onRefreshProgress={handleRefreshProgress}
              />
            )}

          </main>

        </div>
      )}

      {/* Security Auth Modal dialog overlay */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
        />
      )}

    </div>
  );
}
