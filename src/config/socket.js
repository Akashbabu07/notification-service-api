import { Server } from "socket.io";

let io;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: { origin: "http://localhost:3000" }
  });

  io.on("connection", (socket) => {
    socket.on("join", (userId) => {
      socket.join(`user_${userId}`);
    });
  });
};

export const emitNotification = (userId, payload) => {
  io?.to(`user_${userId}`).emit("new_notification", payload);
};
