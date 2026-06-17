/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  BookOpen, Trophy, Sparkles, Send, CheckCircle2, ChevronRight, 
  HelpCircle, ArrowRight, Award, Compass, RefreshCw, Flame, BookText 
} from "lucide-react";
import { Profile, CelestialObject, QuizQuestion } from "../types";

interface AcademyDashboardProps {
  user: Profile;
  celestialObjects: CelestialObject[];
  userProgress: any;
  onRefreshProgress: () => void;
  onSelectCelestial: (obj: CelestialObject) => void;
  activeSelectedObject: CelestialObject | null;
}

export default function AcademyDashboard({
  user,
  celestialObjects,
  userProgress,
  onRefreshProgress,
  onSelectCelestial,
  activeSelectedObject
}: AcademyDashboardProps) {
  const selectedObj = activeSelectedObject || celestialObjects[0];

  // Learning/Quiz State
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const [showQuiz, setShowQuiz] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  
  // Concept pairing answers for match section
  const [matchAnswers, setMatchAnswers] = useState<Record<string, string>>({});

  // AI Discussion State
  const [chatInput, setChatInput] = useState<string>("");
  const [chatHistory, setChatHistory] = useState<{ role: "user" | "nova"; text: string }[]>([]);
  const [aiLoading, setAiLoading] = useState<boolean>(false);

  // Load progress details
  const currentObjProgress = userProgress.progress?.find((p: any) => p.objectId === selectedObj.id) || {
    completedChapters: [],
    quizCompleted: false,
    quizScore: undefined
  };

  // Pre-populate chat history or tips
  useEffect(() => {
    setChatHistory([
      { role: "nova", text: `Welcome back, ${user.username}! I am NOVA Academy, your personal astronomy mentor. Yesterday we scrutinized deep cosmic mysteries. Ask me anything about ${selectedObj.name} or general space science!` }
    ]);
    setShowQuiz(false);
    setQuizScore(null);
    setSelectedAnswers({});
    setMatchAnswers({});
    setActiveChapterIndex(0);
  }, [selectedObj]);

  const handleReadChapter = async (chapterIndex: number) => {
    setActiveChapterIndex(chapterIndex);
    const chapterId = selectedObj.academy.chapters[chapterIndex].id;
    
    // Save chapter read logs
    try {
      const response = await fetch("/api/chapters/read", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          objectId: selectedObj.id,
          chapterId: chapterId
        })
      });
      if (response.ok) {
        onRefreshProgress();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleQuizAnswer = (questionId: string, answer: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const handleMatchSelect = (left: string, right: string) => {
    setMatchAnswers((prev) => ({ ...prev, [left]: right }));
  };

  const handleSubmitQuiz = async () => {
    let score = 0;
    const questions = selectedObj.academy.quiz.questions;

    questions.forEach((q) => {
      if (q.type === "multiple-choice" || q.type === "true-false") {
        if (selectedAnswers[q.id]?.toLowerCase() === q.correctAnswer.toLowerCase()) {
          score++;
        }
      } else if (q.type === "match") {
        // Match concept checker
        const isCorrect = q.matchPairs?.every(pair => matchAnswers[pair.left] === pair.right);
        if (isCorrect) score++;
      }
    });

    setQuizScore(score);

    // POST Score to backend
    try {
      const response = await fetch("/api/quizzes/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          objectId: selectedObj.id,
          score: score,
          details: `Completed Academic Quiz. Score: ${score}/${questions.length}`
        })
      });
      if (response.ok) {
        onRefreshProgress();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Submit chat query to NOVA AI Express proxy
  const handleSendChat = async (e?: React.FormEvent, triggerPrompt?: string) => {
    if (e) e.preventDefault();
    const query = triggerPrompt || chatInput;
    if (!query.trim()) return;

    const userMessage = { role: "user" as const, text: query };
    setChatHistory((prev) => [...prev, userMessage]);
    setChatInput("");
    setAiLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          portal: "academy",
          message: query,
          objectId: selectedObj.id
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error();
      setChatHistory((prev) => [...prev, { role: "nova", text: data.response }]);
    } catch (err) {
      setChatHistory((prev) => [...prev, { role: "nova", text: "SIGNAL LOSS: Faded orbits blocked transmission. Try again in clear skies." }]);
    } finally {
      setAiLoading(false);
      onRefreshProgress();
    }
  };

  // Get active courses certifications eligibility
  const courses = [
    { id: "c1", title: "Solar System Fundamentals", req: ["sun", "earth", "mars"], certName: "Solar System Fundamentals" },
    { id: "c2", title: "Planetary Science Basics", req: ["earth", "mars", "saturn"], certName: "Planetary Science Basics" }
  ];

  const handleIssueCert = async (courseName: string) => {
    try {
      const response = await fetch("/api/certificates/issue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          courseName,
          userName: user.username.toUpperCase()
        })
      });
      const data = await response.json();
      if (response.ok) {
        alert(`Congratulations, ${user.username}! You earned your verified certification in "${courseName}"! View and print it inside your Scholar Profile Certificate Room.`);
        onRefreshProgress();
      } else {
        alert("Course requirements not fulfilled. Complete required quizzes first!");
      }
    } catch (e) {
      alert("Certificate processing server error.");
    }
  };

  return (
    <div id="academy-root" className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto px-4 py-6 font-sans">
      
      {/* LEFT COLUMN: Celestial Path & Chapters Reader (8 cols) */}
      <div id="academy-left" className="lg:col-span-8 space-y-6">
        
        {/* Selection Horizon list */}
        <div id="celestial-scroller" className="border border-slate-900 bg-slate-950/40 p-4 rounded-xl flex items-center gap-3 overflow-x-auto select-none scrollbar-thin">
          <span className="text-xs uppercase font-mono font-bold text-slate-400 shrink-0">STATIONS:</span>
          {celestialObjects.map((obj) => (
            <button
              key={obj.id}
              onClick={() => onSelectCelestial(obj)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition ${selectedObj.id === obj.id ? "bg-blue-600 text-white shadow" : "bg-slate-900 text-slate-400 hover:text-white"}`}
            >
              {obj.name}
            </button>
          ))}
        </div>

        {/* Selected Body Header Card */}
        <div id="celestial-detail-card" className="border border-slate-800 bg-slate-900/40 p-6 rounded-2xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="absolute top-0 right-0 w-64 h-64 bg-radial-gradient from-blue-600/5 to-transparent blur-3xl pointer-events-none" />
          
          <div className="space-y-2 relative z-10">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono bg-blue-900/40 px-2 py-0.5 rounded text-blue-400 font-semibold">{selectedObj.type}</span>
              <span className="text-slate-500 font-mono text-[10px]">COSMIC INDEX ID: {selectedObj.id.toUpperCase()}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white font-sans">{selectedObj.name}</h2>
            <p className="text-slate-400 font-sans text-xs leading-relaxed max-w-lg">{selectedObj.shortDescription}</p>
          </div>

          <div className="shrink-0 flex items-center gap-2 relative z-10 bg-slate-950/60 p-3 rounded-xl border border-slate-800 font-mono text-[10px]">
            <div className="text-right">
              <span className="text-slate-500 uppercase block">QUIZ STATE</span>
              <span className={`font-bold block ${currentObjProgress.quizCompleted ? "text-green-400" : "text-amber-500 animate-pulse"}`}>
                {currentObjProgress.quizCompleted ? `COMPLETED (${currentObjProgress.quizScore || 3}/3)` : "LOCKED / PENDING"}
              </span>
            </div>
            <Trophy className={`w-6 h-6 ${currentObjProgress.quizCompleted ? "text-green-400" : "text-slate-600"}`} />
          </div>
        </div>

        {/* Primary Chapter interface */}
        <div id="academy-chapters-manager" className="border border-slate-800 bg-slate-900/60 p-6 rounded-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-400" />
              <h3 className="text-sm font-bold uppercase tracking-tight text-slate-200">Interactive Curriculum</h3>
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              PROGRESSION: {currentObjProgress.completedChapters?.length || 0} / 5 CHAPTERS COMPLETED
            </span>
          </div>

          {/* Chapters Road Layout */}
          <div className="grid grid-cols-5 gap-2 select-none">
            {selectedObj.academy.chapters.map((ch, idx) => {
              const isRead = currentObjProgress.completedChapters?.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  onClick={() => handleReadChapter(idx)}
                  className={`py-3 px-1 rounded-xl text-center border font-mono transition justify-center cursor-pointer ${activeChapterIndex === idx ? "bg-blue-600/25 border-blue-500 text-white" : isRead ? "bg-slate-950/80 border-slate-800 text-green-400" : "bg-slate-900 border-slate-800 text-slate-500 hover:text-white"}`}
                >
                  <span className="block text-[10px] text-slate-500 uppercase">CH</span>
                  <span className="block text-base font-extrabold">{idx + 1}</span>
                  {isRead && <CheckCircle2 className="w-3.5 h-3.5 mx-auto text-green-500 mt-1" />}
                </button>
              );
            })}
          </div>

          {/* Active Chapter Viewer */}
          <div className="bg-slate-950/60 p-5 rounded-xl border border-slate-800/60 space-y-3 relative">
            <h4 className="text-xs uppercase font-mono text-blue-400 font-bold">
              Chapter {activeChapterIndex + 1}: {selectedObj.academy.chapters[activeChapterIndex].title}
            </h4>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-sans font-normal">
              {selectedObj.academy.chapters[activeChapterIndex].content}
            </p>
            <div className="flex justify-between items-center pt-3 border-t border-slate-900/60 text-[10px] text-slate-500 font-mono">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                <span>Reading grants +20 XP</span>
              </span>
              <button
                onClick={() => {
                  if (activeChapterIndex < 4) handleReadChapter(activeChapterIndex + 1);
                }}
                disabled={activeChapterIndex === 4}
                className="text-blue-400 hover:text-white text-[11px] font-bold flex items-center gap-1 uppercase disabled:opacity-30"
              >
                <span>Next Section</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Trivia facts & Summary */}
          <div className="grid md:grid-cols-2 gap-4 text-xs font-sans">
            <div className="bg-slate-950/30 border border-slate-800 p-4 rounded-xl">
              <span className="text-[10px] uppercase font-mono font-bold text-indigo-400 block mb-1">INTERESTING FACT</span>
              <p className="text-slate-300 text-[11px] leading-relaxed italic">"{selectedObj.academy.interestingFact}"</p>
            </div>
            <div className="bg-slate-950/30 border border-slate-800 p-4 rounded-xl">
              <span className="text-[10px] uppercase font-mono font-bold text-violet-400 block mb-1">FUN COSMIC TRIVIA</span>
              <p className="text-slate-300 text-[11px] leading-relaxed italic">"{selectedObj.academy.funFact}"</p>
            </div>
          </div>

          <div className="bg-blue-950/10 border border-blue-900/30 p-4 rounded-xl font-sans text-xs">
            <span className="text-[10px] uppercase font-mono font-bold text-blue-400 block mb-1">SUMMARY ARCHIVE</span>
            <p className="text-slate-300 text-[11px] leading-relaxed">{selectedObj.academy.summary}</p>
          </div>

          {/* Quiz Action trigger */}
          <div className="pt-2 flex items-center justify-between">
            <p className="text-xs text-slate-400">Finished reading? Verify orbital formulas to earn +{selectedObj.academy.quiz.rewardXp} XP bonus.</p>
            <button
              onClick={() => { setShowQuiz(true); setQuizScore(null); }}
              className="py-2 px-4 rounded-xl bg-green-700 hover:bg-green-600 font-semibold font-sans text-xs text-white transition flex items-center gap-1.5"
            >
              <span>Launch Quiz Console</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* QUIZ SYSTEM INTERFACE OVERLAY PANEL */}
        {showQuiz && (
          <div className="border border-slate-800 bg-slate-950 p-6 rounded-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-green-400" />
                <h3 className="text-sm font-bold uppercase tracking-tight text-white">QUIZ CABINET: {selectedObj.name.toUpperCase()}</h3>
              </div>
              <button onClick={() => setShowQuiz(false)} className="text-xs text-slate-500 hover:text-white uppercase font-mono">Exit</button>
            </div>

            {quizScore === null ? (
              <div className="space-y-6">
                {selectedObj.academy.quiz.questions.map((q, qIndex) => (
                  <div key={q.id} className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/50 space-y-3 font-sans text-xs text-left">
                    <span className="font-mono text-green-400 text-[10px] uppercase tracking-wide">Question {qIndex + 1}: {q.type.replace("-", " ")}</span>
                    <p className="font-bold text-slate-200 mt-1 leading-relaxed text-sm">{q.question}</p>

                    {/* MC Option List */}
                    {q.type === "multiple-choice" && q.options && (
                      <div className="grid sm:grid-cols-2 gap-2 pt-2">
                        {q.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleQuizAnswer(q.id, opt)}
                            className={`p-2.5 rounded-lg border text-left transition ${selectedAnswers[q.id] === opt ? "bg-blue-600/35 border-blue-500 text-white" : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* TF Option List */}
                    {q.type === "true-false" && (
                      <div className="flex gap-3 pt-2">
                        {["true", "false"].map((tf) => (
                          <button
                            key={tf}
                            type="button"
                            onClick={() => handleQuizAnswer(q.id, tf)}
                            className={`flex-1 py-2 px-3 rounded-lg border text-center transition uppercase font-mono font-semibold ${selectedAnswers[q.id] === tf ? "bg-blue-600/35 border-blue-500 text-white" : "bg-slate-950 border-slate-800 text-slate-400"}`}
                          >
                            {tf}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Match pairing Option list */}
                    {q.type === "match" && q.matchPairs && (
                      <div className="space-y-2 pt-2">
                        {q.matchPairs.map((pair) => (
                          <div key={pair.left} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 bg-slate-950 p-2 rounded border border-slate-800/80">
                            <span className="font-bold text-slate-300 font-sans text-xs">{pair.left}</span>
                            <div className="flex gap-1.5 flex-wrap">
                              {q.matchPairs!.map((subPair) => (
                                <button
                                  key={subPair.right}
                                  type="button"
                                  onClick={() => handleMatchSelect(pair.left, subPair.right)}
                                  className={`px-2 py-1 rounded text-[10px] border transition ${matchAnswers[pair.left] === subPair.right ? "bg-green-600 text-white border-green-500" : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`}
                                >
                                  {subPair.right}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                  </div>
                ))}

                <button
                  onClick={handleSubmitQuiz}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition tracking-wider uppercase font-sans"
                >
                  Submit Quiz Answers
                </button>
              </div>
            ) : (
              <div className="text-center py-6 font-sans space-y-4">
                <Trophy className="w-12 h-12 text-yellow-500 mx-auto animate-bounce" />
                <h4 className="text-lg font-bold text-white">QUIZ MARGIN COMPLETE</h4>
                <p className="text-slate-400 text-sm max-w-sm mx-auto">
                  You scored <span className="text-yellow-400 font-bold text-base">{quizScore} / 3</span> correct. Verification records transmitted!
                </p>
                
                {quizScore >= 2 ? (
                  <div className="bg-green-950/20 border border-green-900/60 p-3 rounded-lg text-green-300 text-xs inline-block">
                    Grade Passed! Earning +{selectedObj.academy.quiz.rewardXp} XP and updating active missions!
                  </div>
                ) : (
                  <div className="bg-red-950/20 border border-red-900/60 p-3 rounded-lg text-red-300 text-xs inline-block">
                    Score under passing mark (2/3). Re-read chapters and retry!
                  </div>
                )}

                <div className="pt-2">
                  <button
                    onClick={() => { setShowQuiz(false); setQuizScore(null); }}
                    className="py-2 px-6 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium transition"
                  >
                    Close console
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* RIGHT COLUMN: AI assistant, active missions & certifications list (4 cols) */}
      <div id="academy-right" className="lg:col-span-4 space-y-6">
        
        {/* NOVA AI Mentor Module styled exactly from theme */}
        <div id="ai-mentor-assistant" className="bg-black/40 border border-white/10 rounded-3xl flex flex-col overflow-hidden">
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
                <div className={`w-6 h-6 rounded flex-shrink-0 flex items-center justify-center text-[10px] font-bold ${m.role === "user" ? "bg-slate-750 text-white" : "bg-blue-650 text-white italic font-serif"}`}>
                  {m.role === "user" ? user.username.slice(0, 2).toUpperCase() : "N"}
                </div>
                <div className={`p-3 rounded-2xl border flex-1 text-left ${m.role === "user" ? "bg-blue-600/10 border-blue-500/20 text-blue-100 rounded-tr-none" : "bg-white/5 border-white/5 text-slate-300 rounded-tl-none"}`}>
                  <p className="whitespace-pre-line leading-relaxed text-[11px] font-sans">{m.text}</p>
                </div>
              </div>
            ))}
            {aiLoading && (
              <div className="flex gap-2 text-slate-550 animate-pulse">
                <div className="w-6 h-6 rounded bg-blue-600/30 flex-shrink-0 flex items-center justify-center text-[10px] font-bold">N</div>
                <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none border border-white/5 text-slate-400 text-[10px] flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>NOVA is decoding telemetry...</span>
                </div>
              </div>
            )}
          </div>

          {/* Prompt quick tools */}
          <div className="px-4 pb-1 pt-2 flex flex-wrap gap-1.5">
            <button
              onClick={() => handleSendChat(undefined, "Explain solar flares in easy language")}
              className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[9px] text-blue-400 transition cursor-pointer font-mono"
            >
              "Solar flares"
            </button>
            <button
              onClick={() => handleSendChat(undefined, "Describe the ring structure of gas major giants")}
              className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[9px] text-purple-400 transition cursor-pointer font-mono"
            >
              "Planetary Rings"
            </button>
          </div>

          {/* Typing dock */}
          <form onSubmit={handleSendChat} className="p-4 bg-black/40 border-t border-white/10">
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
                className="absolute right-2 top-1.5 bottom-1.5 px-3 bg-blue-600 hover:bg-blue-500 rounded-lg text-white text-[10px] font-black uppercase transition cursor-pointer"
              >
                Send
              </button>
            </div>
          </form>
        </div>

        {/* Dynamic Missions Panel */}
        <div id="academy-missions-widget" className="border border-slate-800 bg-slate-900/40 p-5 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-emerald-400" />
              <h3 className="text-xs font-bold uppercase text-slate-200">Academy Missions</h3>
            </div>
            <span className="text-[10px] font-mono text-slate-500">ACTIVE REGISTRY</span>
          </div>

          <div className="space-y-3 font-sans text-xs">
            {userProgress.missions?.map((m: any) => (
              <div key={m.id} className="bg-slate-950/40 border border-slate-850 p-2.5 rounded-lg space-y-1.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-300 text-[11px] leading-tight">{m.title}</h4>
                  <span className="text-[9px] font-mono font-bold text-emerald-400">+{m.rewardXp} XP</span>
                </div>
                <p className="text-slate-400 text-[10px] leading-tight">{m.description}</p>
                <div className="flex items-center gap-2 pt-1 font-mono text-[9px] text-slate-500">
                  <div className="flex-1 h-1 bg-slate-900 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 transition-all duration-300"
                      style={{ width: `${Math.min(100, (m.currentValue / m.targetValue) * 100)}%` }}
                    />
                  </div>
                  <span>{m.currentValue}/{m.targetValue}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verifiable Credentials Program */}
        <div id="academy-certifications-widget" className="border border-slate-800 bg-slate-900/40 p-5 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800/80 pb-2">
            <Award className="w-4 h-4 text-amber-500" />
            <h3 className="text-xs font-bold uppercase text-slate-200">Academy Courses Certifications</h3>
          </div>

          <div className="space-y-3.5 font-sans text-xs select-none">
            {courses.map((course) => {
              // Check if completed quizzes for required planets
              const completedCount = course.req.filter(objId => {
                const prog = userProgress.progress?.find((p: any) => p.objectId === objId);
                return prog && prog.quizCompleted;
              }).length;

              const isEligible = completedCount === course.req.length;
              const alreadyCertified = userProgress.certificates?.some((c: any) => c.courseName === course.certName);

              return (
                <div key={course.id} className="bg-slate-950/40 border border-slate-850 p-3 rounded-lg space-y-2">
                  <div>
                    <h4 className="font-bold text-slate-200 text-xs">{course.title}</h4>
                    <p className="text-slate-400 text-[10px] leading-tight mt-0.5">
                      Prerequisite: Pass quizzes for: <span className="italic text-slate-300 font-mono text-[9px]">{course.req.join(", ").toUpperCase()}</span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-slate-500 uppercase">PREREQ COMPLETED: {completedCount}/{course.req.length}</span>
                    {alreadyCertified ? (
                      <span className="text-green-400 font-bold uppercase flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>ISSUED</span>
                      </span>
                    ) : isEligible ? (
                      <button
                        onClick={() => handleIssueCert(course.certName)}
                        className="py-1 px-3 bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 rounded cursor-pointer transition text-[9px] uppercase tracking-wide"
                      >
                        Claim Cert
                      </button>
                    ) : (
                      <span className="text-slate-500 hover:text-slate-400 cursor-help" title="Read required celestial chapters and pass their quizzes to unlock certificate options!">
                        LOCKED
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
