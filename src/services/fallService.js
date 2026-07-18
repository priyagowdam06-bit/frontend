import API from "../api/axios";

export const getFallHistory = async (deviceId) => {
  const token = localStorage.getItem("token");

  const response = await API.get(`/fall/history/${deviceId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};