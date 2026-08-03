import { io } from "socket.io-client";

const socket = io("http://192.168.31.160:3000", {
  transports: ["websocket"],
});

export default socket;