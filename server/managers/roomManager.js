const rooms = new Map();

export function createRoom(roomId, hostId) {
  rooms.set(roomId, {
  id: roomId,

  host: {
    id: hostId,
  },

  guest: null,
});

  return rooms.get(roomId);
}

export function getRoom(roomId) {
  return rooms.get(roomId);
}


export function joinRoom(roomId, guestId) {
  const room = rooms.get(roomId);

  if (!room) {
    return {
      success: false,
      message: "Room not found",
    };
  }

  if (room.guest) {
    return {
      success: false,
      message: "Room is full",
    };
  }

  room.guest = {
    id: guestId,
  };

  return {
    success: true,
    room,
  };
}