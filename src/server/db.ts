/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import fs from "fs";
import path from "path";
import { 
  Profile, UserProgress, UserMission, UserAchievement, 
  UserCertificate, UserFavorite, UserAIHistory, ResearchBookmark, ActivityLog, UserRank, PortalType
} from "../types.js";

const DB_FILE = path.join(process.cwd(), "data", "db.json");

// Ensure data folder exists
const dataDir = path.dirname(DB_FILE);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

interface DatabaseSchema {
  profiles: Profile[];
  user_progress: UserProgress[];
  user_missions: UserMission[];
  user_achievements: UserAchievement[];
  user_certificates: UserCertificate[];
  user_favorites: UserFavorite[];
  user_ai_history: UserAIHistory[];
  research_bookmarks: ResearchBookmark[];
  activity_logs: ActivityLog[];
}

const DEFAULT_DB: DatabaseSchema = {
  profiles: [
    {
      id: "admin-id",
      username: "astronomaster",
      email: "likhitaanand123@gmail.com",
      phoneNumber: "+15550199",
      bio: "Chief Cosmologist and Administrator of Nebulae Navigator Ecosystem",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=admin",
      role: "admin",
      joinDate: new Date().toISOString(),
      xp: 2450,
      rank: UserRank.ASTRONOMER,
      streak: 7,
      lastActiveDate: new Date().toISOString(),
      portalPreference: "research"
    }
  ],
  user_progress: [],
  user_missions: [],
  user_achievements: [
    {
      id: "ach_pioneer",
      userId: "admin-id",
      title: "First Launch",
      description: "Successfully crossed orbit into the Nebulae Navigator Ecosystem.",
      icon: "rocket",
      unlockedAt: new Date().toISOString()
    }
  ],
  user_certificates: [],
  user_favorites: [],
  user_ai_history: [],
  research_bookmarks: [],
  activity_logs: []
};

// Seed initial database
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_DB, null, 2), "utf-8");
}

class JSONDatabase {
  private schema: DatabaseSchema = DEFAULT_DB;

  constructor() {
    this.read();
  }

  private read() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const content = fs.readFileSync(DB_FILE, "utf-8");
        this.schema = JSON.parse(content);
      }
    } catch (e) {
      console.error("Database reading failed, using defaults:", e);
      this.schema = DEFAULT_DB;
    }
  }

  private write() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.schema, null, 2), "utf-8");
    } catch (e) {
      console.error("Database writing failed:", e);
    }
  }

  // --- Auth & Profiles ---
  getProfile(userId: string): Profile | null {
    this.read();
    return this.schema.profiles.find((p) => p.id === userId) || null;
  }

  getProfileByEmail(email: string): Profile | null {
    this.read();
    return this.schema.profiles.find((p) => p.email.toLowerCase() === email.toLowerCase()) || null;
  }

  createProfile(profile: Profile): Profile {
    this.read();
    // Pre-populate standard missions for new user
    this.schema.profiles.push(profile);
    this.seedUserMissions(profile.id);
    this.logActivity(profile.id, "signup", "Created a new user account.");
    this.write();
    return profile;
  }

  updateProfile(userId: string, updates: Partial<Profile>): Profile | null {
    this.read();
    const index = this.schema.profiles.findIndex((p) => p.id === userId);
    if (index === -1) return null;
    this.schema.profiles[index] = { ...this.schema.profiles[index], ...updates };
    this.write();
    return this.schema.profiles[index];
  }

  getAllProfiles(): Profile[] {
    this.read();
    return this.schema.profiles;
  }

  // --- Missions Seeding & Progress ---
  private seedUserMissions(userId: string) {
    const missions: UserMission[] = [
      {
        id: `mis_earth_${userId}`,
        userId,
        title: "Explore Earth",
        description: "Complete all 5 chapters of our vibrant planet Earth.",
        type: "explore",
        targetValue: 5,
        currentValue: 0,
        completed: false,
        rewardXp: 120
      },
      {
        id: `mis_quiz_${userId}`,
        userId,
        title: "Galaxy Brain",
        description: "Complete 3 celestial object quizzes in the Solar Academy.",
        type: "quiz",
        targetValue: 3,
        currentValue: 0,
        completed: false,
        rewardXp: 150
      },
      {
        id: `mis_nova_${userId}`,
        userId,
        title: "Engage with NOVA AI",
        description: "Ask the NOVA AI Assistant 5 questions across science chapters.",
        type: "chat",
        targetValue: 5,
        currentValue: 0,
        completed: false,
        rewardXp: 100
      },
      {
        id: `mis_streak_${userId}`,
        userId,
        title: "Comet Consistency",
        description: "Interact on the navigator platform to raise active days.",
        type: "streak",
        targetValue: 3,
        currentValue: 1,
        completed: false,
        rewardXp: 80
      }
    ];
    this.schema.user_missions = this.schema.user_missions.filter((m) => m.userId !== userId);
    this.schema.user_missions.push(...missions);
  }

  getMissions(userId: string): UserMission[] {
    this.read();
    return this.schema.user_missions.filter((m) => m.userId === userId);
  }

  updateMissionProgress(userId: string, type: "explore" | "quiz" | "chat" | "streak", stepValue: number) {
    this.read();
    const missions = this.schema.user_missions.filter((m) => m.userId === userId && m.type === type && !m.completed);
    missions.forEach((m) => {
      m.currentValue = Math.min(m.targetValue, m.currentValue + stepValue);
      if (m.currentValue >= m.targetValue) {
        m.completed = true;
        m.completedAt = new Date().toISOString();
        this.addXp(userId, m.rewardXp, `Completed Mission: ${m.title}`);
        this.unlockAchievement(userId, `Completed: ${m.title}`, `Earned a master badge for training.`, "award");
      }
    });
    this.write();
  }

  // --- XP, Level & Ranks ---
  addXp(userId: string, xpPoints: number, reason: string) {
    this.read();
    const profile = this.schema.profiles.find((p) => p.id === userId);
    if (!profile) return;
    
    profile.xp += xpPoints;
    
    // Calculate Ranks
    // Cadet: 0-200, Explorer: 201-500, Navigator: 501-1000, Scientist: 1001-1800, Astronomer: 1801-3000, Cosmologist: 3001-5000, Universe Master: 5001+
    const oldRank = profile.rank;
    if (profile.xp <= 200) profile.rank = UserRank.CADET;
    else if (profile.xp <= 500) profile.rank = UserRank.EXPLORER;
    else if (profile.xp <= 1000) profile.rank = UserRank.NAVIGATOR;
    else if (profile.xp <= 1800) profile.rank = UserRank.SCIENTIST;
    else if (profile.xp <= 3000) profile.rank = UserRank.ASTRONOMER;
    else if (profile.xp <= 5000) profile.rank = UserRank.COSMOLOGIST;
    else profile.rank = UserRank.UNIVERSE_MASTER;

    if (oldRank !== profile.rank) {
      this.unlockAchievement(
        userId, 
        `Rank Up: ${profile.rank}`, 
        `Ascended the astronomy ranking files to become ${profile.rank}!`, 
        "award"
      );
    }

    this.logActivity(userId, "xp_award", `Earned ${xpPoints} XP for ${reason}.`);
    this.write();
  }

  // --- Chapter Progress ---
  getProgress(userId: string): UserProgress[] {
    this.read();
    return this.schema.user_progress.filter((p) => p.userId === userId);
  }

  recordChapterRead(userId: string, objectId: string, chapterId: string) {
    this.read();
    let record = this.schema.user_progress.find((p) => p.userId === userId && p.objectId === objectId);
    if (!record) {
      record = {
        userId,
        objectId,
        completedChapters: [],
        quizCompleted: false,
        lastAccessed: new Date().toISOString()
      };
      this.schema.user_progress.push(record);
    }
    
    if (!record.completedChapters.includes(chapterId)) {
      record.completedChapters.push(chapterId);
      record.lastAccessed = new Date().toISOString();
      this.addXp(userId, 20, `Reading chapter ${chapterId} of ${objectId}`);
      
      // Update Earth mission progress
      if (objectId === "earth") {
        this.updateMissionProgress(userId, "explore", 1);
      }
    }
    this.write();
  }

  // --- Quizzes ---
  recordQuizScore(userId: string, objectId: string, score: number, details: string) {
    this.read();
    let record = this.schema.user_progress.find((p) => p.userId === userId && p.objectId === objectId);
    if (!record) {
      record = {
        userId,
        objectId,
        completedChapters: [],
        quizCompleted: true,
        quizScore: score,
        lastAccessed: new Date().toISOString()
      };
      this.schema.user_progress.push(record);
    } else {
      record.quizCompleted = true;
      record.quizScore = Math.max(record.quizScore || 0, score);
      record.lastAccessed = new Date().toISOString();
    }

    // Award XP
    this.addXp(userId, 50 + (score * 10), `Completed quiz for ${objectId} - Score: ${score}/3`);
    this.updateMissionProgress(userId, "quiz", 1);
    this.logActivity(userId, "quiz_complete", `Completed quiz on ${objectId} scoring ${score}.`);
    this.write();
  }

  // --- Achievements ---
  getAchievements(userId: string): UserAchievement[] {
    this.read();
    return this.schema.user_achievements.filter((a) => a.userId === userId);
  }

  unlockAchievement(userId: string, title: string, description: string, icon: string) {
    this.read();
    const acts = this.schema.user_achievements.filter((a) => a.userId === userId);
    if (acts.some((a) => a.title === title)) return; // already unlocked

    const newAch: UserAchievement = {
      id: `ach_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      userId,
      title,
      description,
      icon,
      unlockedAt: new Date().toISOString()
    };
    this.schema.user_achievements.push(newAch);
    this.addXp(userId, 100, `Unlocking Achievement: ${title}`);
    this.write();
  }

  // --- Certificates ---
  getCertificates(userId: string): UserCertificate[] {
    this.read();
    return this.schema.user_certificates.filter((c) => c.userId === userId);
  }

  issueCertificate(userId: string, courseName: string, userName: string): UserCertificate {
    this.read();
    const certs = this.schema.user_certificates.filter((c) => c.userId === userId && c.courseName === courseName);
    if (certs.length > 0) return certs[0]; // return existing

    const cid = `CRT-AST-${Math.floor(1000 + Math.random() * 9000)}-${Date.now().toString().slice(-4)}`;
    const newCert: UserCertificate = {
      id: `cert_${Date.now()}`,
      userId,
      courseName,
      userName,
      issueDate: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
      qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`VEFIFY: ${cid} Course: ${courseName}`)}`,
      certificateId: cid
    };

    this.schema.user_certificates.push(newCert);
    this.addXp(userId, 300, `Earning Certification in ${courseName}`);
    this.unlockAchievement(userId, `${courseName} Certified`, `Earned a verified micro-credential.`, "award");
    this.write();
    return newCert;
  }

  // --- Favorites ---
  getFavorites(userId: string): string[] {
    this.read();
    return this.schema.user_favorites.filter((f) => f.userId === userId).map((f) => f.objectId);
  }

  toggleFavorite(userId: string, objectId: string): boolean {
    this.read();
    const index = this.schema.user_favorites.findIndex((f) => f.userId === userId && f.objectId === objectId);
    let added = false;
    if (index === -1) {
      this.schema.user_favorites.push({
        userId,
        objectId,
        addedAt: new Date().toISOString()
      });
      added = true;
      this.logActivity(userId, "favorite_add", `Added ${objectId} to favorites.`);
    } else {
      this.schema.user_favorites.splice(index, 1);
      this.logActivity(userId, "favorite_remove", `Removed ${objectId} from favorites.`);
    }
    this.write();
    return added;
  }

  // --- AI Chat History ---
  getAIHistory(userId: string): UserAIHistory[] {
    this.read();
    return this.schema.user_ai_history.filter((h) => h.userId === userId);
  }

  logAIChat(userId: string, portal: PortalType, message: string, response: string) {
    this.read();
    const log: UserAIHistory = {
      id: `ai_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      userId,
      portal,
      message,
      response,
      timestamp: new Date().toISOString()
    };
    this.schema.user_ai_history.push(log);
    this.updateMissionProgress(userId, "chat", 1);
    this.write();
  }

  // --- Research Bookmarks & Notes ---
  getBookmarks(userId: string): ResearchBookmark[] {
    this.read();
    return this.schema.research_bookmarks.filter((b) => b.userId === userId);
  }

  saveBookmark(userId: string, objectId: string, chapterIndex: number, note?: string) {
    this.read();
    const index = this.schema.research_bookmarks.findIndex(
      (b) => b.userId === userId && b.objectId === objectId && b.chapterIndex === chapterIndex
    );
    if (index !== -1) {
      this.schema.research_bookmarks[index].note = note;
    } else {
      this.schema.research_bookmarks.push({
        userId,
        objectId,
        chapterIndex,
        note,
        savedAt: new Date().toISOString()
      });
    }
    this.logActivity(userId, "bookmark_save", `Bookmarked research chapter ${chapterIndex + 1} of ${objectId}.`);
    this.write();
  }

  deleteBookmark(userId: string, objectId: string, chapterIndex: number) {
    this.read();
    const index = this.schema.research_bookmarks.findIndex(
      (b) => b.userId === userId && b.objectId === objectId && b.chapterIndex === chapterIndex
    );
    if (index !== -1) {
      this.schema.research_bookmarks.splice(index, 1);
      this.write();
    }
  }

  // --- Activity logs ---
  logActivity(userId: string, action: string, details: string) {
    // Keep internal buffer of 200 logs
    const log: ActivityLog = {
      id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      userId,
      action,
      details,
      timestamp: new Date().toISOString()
    };
    this.schema.activity_logs.push(log);
    if (this.schema.activity_logs.length > 200) {
      this.schema.activity_logs.shift();
    }
  }

  getActivityLogs(userId: string): ActivityLog[] {
    this.read();
    return this.schema.activity_logs.filter((l) => l.userId === userId).reverse();
  }

  getSystemAnalytics(): any {
    this.read();
    return {
      totalUsers: this.schema.profiles.length,
      activeStreaksMax: Math.max(...this.schema.profiles.map((p) => p.streak), 0),
      quizzesSubmitted: this.schema.user_progress.filter((p) => p.quizCompleted).length,
      certificatesIssued: this.schema.user_certificates.length,
      aiQuestionsAnswered: this.schema.user_ai_history.length,
      recentLogs: this.schema.activity_logs.slice(-10).reverse()
    };
  }

  // --- Streaks ---
  incrementStreak(userId: string) {
    this.read();
    const profile = this.schema.profiles.find((p) => p.id === userId);
    if (!profile) return;

    const now = new Date();
    if (profile.lastActiveDate) {
      const lastActive = new Date(profile.lastActiveDate);
      const diffTime = Math.abs(now.getTime() - lastActive.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        profile.streak += 1;
        this.addXp(userId, 50, `Daily Active Streak Day ${profile.streak}`);
        this.updateMissionProgress(userId, "streak", 1);
      } else if (diffDays > 1) {
        profile.streak = 1;
      }
    } else {
      profile.streak = 1;
    }
    profile.lastActiveDate = now.toISOString();
    this.write();
  }
}

export const db = new JSONDatabase();
export default db;
