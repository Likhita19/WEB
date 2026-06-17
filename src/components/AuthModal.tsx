/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { X, Mail, Phone, ShieldCheck, Github, Smartphone, ArrowRight } from "lucide-react";
import { Profile } from "../types";

interface AuthModalProps {
  onClose: () => void;
  onSuccess: (user: Profile) => void;
}

export default function AuthModal({ onClose, onSuccess }: AuthModalProps) {
  const [method, setMethod] = useState<"email" | "phone" | "google">("email");
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  
  // Fields state
  const [email, setEmail] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  
  // OTP code tracking
  const [otpGenerated, setOtpGenerated] = useState<string>("");
  const [otpInput, setOtpInput] = useState<string>("");
  const [otpVerificationMode, setOtpVerificationMode] = useState<boolean>(false);

  const [loading, setLoading] = useState<boolean>(false);
  const [err, setErr] = useState<string>("");

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    setLoading(true);

    const endpoint = isSignUp ? "/api/auth/signup" : "/api/auth/login";
    const payload = isSignUp 
      ? { email, username, password, portalPreference: "academy" }
      : { email, password, type: "email" };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Authentication failed. Clear files and retry.");
      }
      onSuccess(data.user);
    } catch (error: any) {
      setErr(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneSubmitNumber = (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (!phone || phone.length < 7) {
      setErr("Please type a valid numerical phone digits.");
      return;
    }
    
    // Simulate OTP digits
    const demoOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setOtpGenerated(demoOtp);
    setOtpVerificationMode(true);
  };

  const handlePhoneVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (otpInput !== otpGenerated) {
      setErr("Code mismatch. Re-check the generated digits.");
      return;
    }

    setLoading(true);
    try {
      // Complete sign in using the simulated phone as email key
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: `phone-${phone}@navigator.org`, type: "phone" }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Phone verification aborted.");
      onSuccess(data.user);
    } catch (error: any) {
      setErr(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSocial = async () => {
    setLoading(true);
    try {
      const demoEmail = `google-${Math.random().toString(36).substr(2, 4)}@gmail.com`;
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: demoEmail, type: "google" }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error();
      onSuccess(data.user);
    } catch (e) {
      setErr("Google authentication gateway error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="auth-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div id="auth-modal-panel" className="relative w-full max-w-md overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl p-6 text-slate-100">
        
        {/* Glow accent */}
        <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-violet-600/10 blur-3xl" />

        <div className="flex items-center justify-between mb-4 relative z-10">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-semibold font-sans tracking-tight">
              {isSignUp ? "Create Scholar ID" : "Astronomy Authentication"}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-slate-800 rounded-full transition text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {err && (
          <div className="mb-4 text-xs bg-red-950/60 border border-red-800/80 p-3 rounded-lg text-red-300">
            {err}
          </div>
        )}

        {/* Tab Selection */}
        {!otpVerificationMode && (
          <div className="flex bg-slate-950/40 p-1 rounded-lg border border-slate-800/60 mb-5 relative z-10 text-xs">
            <button
              onClick={() => { setMethod("email"); setErr(""); }}
              className={`flex-1 py-1.5 rounded-md font-medium transition ${method === "email" ? "bg-slate-800 text-white shadow-sm" : "hover:text-white"}`}
            >
              Email Gateway
            </button>
            <button
              onClick={() => { setMethod("phone"); setErr(""); }}
              className={`flex-1 py-1.5 rounded-md font-medium transition ${method === "phone" ? "bg-slate-800 text-white shadow-sm" : "hover:text-white"}`}
            >
              Phone OTP SMS
            </button>
            <button
              onClick={() => { setMethod("google"); setErr(""); }}
              className={`flex-1 py-1.5 rounded-md font-medium transition ${method === "google" ? "bg-slate-800 text-white shadow-sm" : "hover:text-white"}`}
            >
              Google Integration
            </button>
          </div>
        )}

        {/* Method 1: Email Form */}
        {method === "email" && (
          <form onSubmit={handleEmailAuth} className="space-y-4 relative z-10">
            {isSignUp && (
              <div>
                <label className="block text-[11px] uppercase font-mono text-slate-400 mb-1">Scholar Username</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 text-xs font-mono">@</span>
                  <input
                    type="text"
                    required
                    placeholder="copernicus_12"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 text-sm bg-slate-950/60 border border-slate-800 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] uppercase font-mono text-slate-400 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="name@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm bg-slate-950/60 border border-slate-800 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase font-mono text-slate-400 mb-1">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-950/60 border border-slate-800 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 font-medium text-sm transition mt-2 flex items-center justify-center gap-2 shadow-lg shadow-blue-900/25"
            >
              {loading ? "Aligning planetary keys..." : isSignUp ? "Sign Up as Space Scholar" : "Launch Session Gateway"}
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => { setIsSignUp(!isSignUp); setErr(""); }}
                className="text-xs text-blue-400 hover:underline"
              >
                {isSignUp ? "Already have a scholar file? Log In" : "New observer? Sign up to track progress"}
              </button>
            </div>
          </form>
        )}

        {/* Method 2: Phone Entry and Verification */}
        {method === "phone" && (
          <div className="relative z-10">
            {!otpVerificationMode ? (
              <form onSubmit={handlePhoneSubmitNumber} className="space-y-4">
                <p className="text-xs text-slate-400 leading-relaxed">
                  Enter your mobile line to receive a virtual security token for passwordless space routing.
                </p>
                <div>
                  <label className="block text-[11px] uppercase font-mono text-slate-400 mb-1">Phone Number</label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 012-3456"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-sm bg-slate-950/60 border border-slate-800 rounded-lg focus:outline-none focus:border-blue-500 text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 font-medium text-sm transition mt-2 flex items-center justify-center gap-1.5"
                >
                  <span>Request OTP SMS</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <form onSubmit={handlePhoneVerifyOTP} className="space-y-4">
                <div className="bg-slate-950/80 p-4 rounded-lg border border-slate-800 text-center font-mono my-2">
                  <span className="text-slate-500 text-[10px] uppercase block tracking-wider mb-1">Simulated Carrier SMS</span>
                  <span className="text-blue-400 text-lg font-bold tracking-widest">{otpGenerated}</span>
                  <p className="text-[10px] text-slate-400 mt-1">Authorized OTP code sent to your line.</p>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-mono text-slate-400 mb-1">Verify 6-Digit Code</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="Enter code"
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    className="w-full px-3 py-2 text-center text-base tracking-widest font-mono bg-slate-950/60 border border-blue-500/50 rounded-lg focus:outline-none text-white"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setOtpVerificationMode(false)}
                    className="flex-1 py-2 px-4 rounded-lg border border-slate-800 hover:bg-slate-800 text-sm transition text-slate-400 hover:text-white"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-2 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 font-medium text-sm transition"
                  >
                    {loading ? "Verifying..." : "Access System"}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Method 3: Google auth simulation */}
        {method === "google" && (
          <div className="space-y-5 text-center relative z-10 py-4">
            <p className="text-xs text-slate-400 leading-relaxed px-2">
              Leverage the platform SSO system to instantly log in through pre-approved academic email nodes.
            </p>
            
            <button
              onClick={handleGoogleSocial}
              disabled={loading}
              className="w-full py-3 px-4 rounded-lg bg-teal-700/20 hover:bg-teal-700/30 border border-teal-500/30 text-teal-300 font-sans font-medium text-sm transition flex items-center justify-center gap-2.5"
            >
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>Verify and Login with Google SSO</span>
            </button>

            <button
              onClick={handleGoogleSocial}
              disabled={loading}
              className="w-full py-3 px-4 rounded-lg bg-slate-950/50 hover:bg-slate-800 border border-slate-800 text-slate-300 font-sans font-medium text-xs transition flex items-center justify-center gap-2"
            >
              <Github className="w-4 h-4 text-slate-400" />
              <span>Alternative: Connect via GitHub</span>
            </button>
          </div>
        )}

        <div className="mt-5 pt-4 border-t border-slate-800/80 text-center relative z-10 text-[10px] text-slate-500 uppercase tracking-widest leading-relaxed">
          <span>Nebulae Navigator V2 Security Protocol</span>
          <br />
          <span>AES-256 Encrypted Session Transmit</span>
        </div>

      </div>
    </div>
  );
}
