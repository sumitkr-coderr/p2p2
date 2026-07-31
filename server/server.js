import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import { registerRoomHandlers } from "./socket/handlers/room.handler.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
  },
});

app.get("/", (req, res) => {
  res.send("DevDrop Signaling Server 🚀");
});

io.on("connection", (socket) => {
  console.log(`✅ Connected: ${socket.id}`);

  socket.on("disconnect", () => {
    console.log(`❌ Disconnected: ${socket.id}`);
  });

  registerRoomHandlers(socket);

   socket.on("disconnect", () => {
    console.log(`❌ Disconnected: ${socket.id}`);
  });
});

const PORT = 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});