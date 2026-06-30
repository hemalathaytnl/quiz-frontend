import api from "./api";

export const getLeaderboard = () => api.get("/leaderboard").then((r) => r.data);
export const getLeaderboardByQuiz = (quizId) =>
  api.get(`/leaderboard/${quizId}`).then((r) => r.data);
