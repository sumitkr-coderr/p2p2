import { EVENTS } from "../../../shared/events.js";
import { generateRoomId } from "../../utils/generateRoomId.js";
import { createRoom, joinRoom } from "../../managers/roomManager.js";
export function registerRoomHandlers(socket) {
  // Create Room
  socket.on(EVENTS.CREATE_ROOM, () => {
  console.log("🔥 CREATE_ROOM event received");
    const roomId = generateRoomId();

    createRoom(roomId, socket.id);

    console.log(`Room Created: ${roomId}`);

    socket.emit(EVENTS.ROOM_CREATED, {
      roomId,
    });
  });

  // Join Room
  socket.on(EVENTS.JOIN_ROOM, ({ roomId }) => {
    const result = joinRoom(roomId, socket.id);

    if (!result.success) {
      if (result.message === "Room not found") {
        socket.emit(EVENTS.ROOM_NOT_FOUND);
        return;
      }

      if (result.message === "Room is full") {
        socket.emit(EVENTS.ROOM_FULL);
        return;
      }

      return;
    }

    socket.emit(EVENTS.ROOM_JOINED, {
      roomId,
    });
  });
}