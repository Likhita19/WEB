/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Portals
export type PortalType = "academy" | "research";

// User Ranks
export enum UserRank {
  CADET = "Cadet",
  EXPLORER = "Explorer",
  NAVIGATOR = "Navigator",
  SCIENTIST = "Scientist",
  ASTRONOMER = "Astronomer",
  COSMOLOGIST = "Cosmologist",
  UNIVERSE_MASTER = "Universe Master",
}

// User Profiles
export interface Profile {
  id: string;
  username: string;
  email: string;
  phoneNumber?: string;
  bio?: string;
  avatar: string; // URL or identifier
  role: "guest" | "student" | "researcher" | "admin";
  joinDate: string;
  xp: number;
  rank: UserRank;
  streak: number;
  lastActiveDate?: string;
  portalPreference: PortalType;
}

// Learning/Quiz metrics
export interface UserProgress {
  userId: string;
  objectId: string; // e.g. "mars"
  completedChapters: string[]; // list of completed chapter IDs/indices
  quizCompleted: boolean;
  quizScore?: number;
  lastAccessed: string;
}

export interface UserMission {
  id: string;
  userId: string;
  title: string;
  description: string;
  type: "explore" | "quiz" | "chat" | "streak";
  targetValue: number;
  currentValue: number;
  completed: boolean;
  rewardXp: number;
  completedAt?: string;
}

export interface UserAchievement {
  id: string;
  userId: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: string;
}

export interface UserCertificate {
  id: string;
  userId: string;
  courseName: string;
  userName: string;
  issueDate: string;
  qrCodeUrl: string;
  certificateId: string;
}

export interface UserFavorite {
  userId: string;
  objectId: string;
  addedAt: string;
}

export interface UserAIHistory {
  id: string;
  userId: string;
  portal: PortalType;
  message: string;
  response: string;
  timestamp: string;
}

export interface ResearchBookmark {
  userId: string;
  objectId: string;
  chapterIndex: number;
  note?: string;
  savedAt: string;
}

// Celestial Objects (Static content schema)
export interface Chapter {
  id: string;
  title: string;
  content: string;
}

export interface QuizQuestion {
  id: string;
  type: "multiple-choice" | "true-false" | "match";
  question: string;
  options?: string[]; // for multiple choice
  correctAnswer: string; // or option index, or true/false representation
  matchPairs?: { left: string; right: string }[]; // for match concepts
}

export interface Quiz {
  objectId: string;
  questions: QuizQuestion[];
  rewardXp: number;
}

export interface CelestialObject {
  id: string;
  name: string;
  type: "star" | "planet" | "moon" | "asteroid" | "comet" | "nebula" | "galaxy" | "blackhole";
  shortDescription: string;
  size: number; // visual radius scale in canvas simulator
  color: string; // base hex color for 3D simulator
  orbitRadius: number; // orbital distance in canvas simulator
  orbitSpeed: number; // visual angular speed in canvas simulator
  hasRings?: boolean;
  ringsColor?: string;
  
  // Academy Data
  academy: {
    chapters: Chapter[]; // exactly 5 chapters
    interestingFact: string;
    funFact: string;
    summary: string;
    quiz: Quiz;
    aiPrompt: string;
    xpReward: number;
  };

  // Research Data
  research: {
    chapters: Chapter[]; // exactly 10 chapters
    physicalSpecs: {
      mass: string;
      radius: string;
      density: string;
      surfaceGravity: string;
      temperatureRange: string;
      escapeVelocity: string;
    };
    orbitalMechanics: {
      semiMajorAxis: string;
      eccentricity: string;
      orbitalPeriod: string;
      inclination: string;
    };
    composition: { Name: string; Percentage: number }[];
    unsolvedQuestions: string[];
    currentModels: string[];
    xpReward: number;
  };
}

// Activity logs
export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  details: string;
  timestamp: string;
}
