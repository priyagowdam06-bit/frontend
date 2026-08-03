import API from "../api/axios";

// Get latest AI analysis
export const getLatestAnalysis = async () => {
  const response = await API.get("/ai/latest");
  return response.data;
};

// Get AI history
export const getAIHistory = async () => {
  const response = await API.get("/ai/history");
  return response.data;
};

// Save AI analysis
export const analyzeAIData = async (data) => {
  const response = await API.post("/ai/analyze", data);
  return response.data;
};