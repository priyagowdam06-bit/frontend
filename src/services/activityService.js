import API from "../api/axios";

export const getActivityAnalytics = async (deviceId) => {
  const token = localStorage.getItem("token");

  const response = await API.get(
    `/activity/analytics?deviceId=${deviceId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const updateActivityAnalytics = async (activityData) => {
  const token = localStorage.getItem("token");

  const response = await API.post(
    "/activity/update",
    activityData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};