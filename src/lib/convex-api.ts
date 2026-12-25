import { makeFunctionReference } from "convex/server";

export const talefootApi = {
  auth: {
    refreshSession: makeFunctionReference<"mutation">("auth:refreshSession"),
    signOut: makeFunctionReference<"mutation">("auth:signOut"),
    isAuthenticated: makeFunctionReference<"query">("auth:isAuthenticated"),
    signUpWithUsernamePassword: makeFunctionReference<"mutation">(
      "auth:signUpWithUsernamePassword"
    ),
    signInWithUsernamePassword: makeFunctionReference<"mutation">(
      "auth:signInWithUsernamePassword"
    ),
  },
  users: {
    getCurrentUser: makeFunctionReference<"query">("users:getCurrentUser"),
    syncUsernameAndRole: makeFunctionReference<"mutation">(
      "users:syncUsernameAndRole"
    ),
    updateProfile: makeFunctionReference<"mutation">("users:updateProfile"),
  },
  trails: {
    listPublished: makeFunctionReference<"query">("trails:listPublished"),
    getBySlug: makeFunctionReference<"query">("trails:getBySlug"),
    listMine: makeFunctionReference<"query">("trails:listMine"),
    generateAudioUploadUrl: makeFunctionReference<"mutation">(
      "trails:generateAudioUploadUrl"
    ),
    createTrailWithCheckpoints: makeFunctionReference<"mutation">(
      "trails:createTrailWithCheckpoints"
    ),
    updateTrailStatus: makeFunctionReference<"mutation">(
      "trails:updateTrailStatus"
    ),
  },
  progress: {
    getMyInteractionsForTrail: makeFunctionReference<"query">(
      "progress:getMyInteractionsForTrail"
    ),
    toggleBookmark: makeFunctionReference<"mutation">(
      "progress:toggleBookmark"
    ),
    toggleReaction: makeFunctionReference<"mutation">(
      "progress:toggleReaction"
    ),
    markCheckpointCompleted: makeFunctionReference<"mutation">(
      "progress:markCheckpointCompleted"
    ),
    saveChallengeNote: makeFunctionReference<"mutation">(
      "progress:saveChallengeNote"
    ),
    listMySavedAndCompleted: makeFunctionReference<"query">(
      "progress:listMySavedAndCompleted"
    ),
  },
  reports: {
    submitReport: makeFunctionReference<"mutation">("reports:submitReport"),
    listReportsForAdmin: makeFunctionReference<"query">(
      "reports:listReportsForAdmin"
    ),
    resolveReport: makeFunctionReference<"mutation">("reports:resolveReport"),
  },
  transcription: {
    transcribeCheckpointAudio: makeFunctionReference<"action">(
      "transcription:transcribeCheckpointAudio"
    ),
  },
  seed: {
    seedDemoTrails: makeFunctionReference<"mutation">("seed:seedDemoTrails"),
  },
  analytics: {
    getVisitCount: makeFunctionReference<"query">("analytics:getVisitCount"),
    recordVisit: makeFunctionReference<"mutation">("analytics:recordVisit"),
  },
};
