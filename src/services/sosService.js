import axios from "axios";

const API = "http://localhost:3000/api/sos/send";

export const sendSOS = async (data) => {
  const token = localStorage.getItem("token");

  const response = await axios.post(API, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};