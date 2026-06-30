import api from "./api";

export const submitAttempt = (payload) =>
  api.post("/attempts", payload).then((r) => r.data);
export const getMyAttempts = () => api.get("/attempts/me").then((r) => r.data);
