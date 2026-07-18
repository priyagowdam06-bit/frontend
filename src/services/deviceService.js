import API from "../api/axios";

export const getDeviceStatus = async (deviceId) => {
  const token = localStorage.getItem("token");

  const response = await API.get(`/device/status/${deviceId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};