import axios from "axios";

const API = axios.create({
  baseURL: "http://192.168.31.160:3000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;