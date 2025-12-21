import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

interface User {
  socket: WebSocket;
  roomId: string;
  username: string;
}

let allSockets: User[] = [];

wss.on("connection", (socket) => {
  socket.on("message", (data) => {
    const message = JSON.parse(data.toString());

    // JOIN ROOM
    if (message.type === "JOIN_ROOM") {
      const { roomId, username } = message.payload;
      const existingUsername = allSockets.filter(u => u.roomId === roomId).map(u => u.username);

      let finalUsername = username;
      let suffix = 2;
      while (existingUsername.includes(finalUsername)) {
        finalUsername = `${username}#${suffix}`;
        suffix++;
      }

      allSockets.push({ socket, roomId, username: finalUsername });

      socket.send(JSON.stringify({
        type: "JOIN_SUCCESS",
        payload: {
          roomId,
          username: finalUsername
        }
      }));

      // SYSTEM MESSAGE
      allSockets
        .filter(u => u.roomId === roomId)
        .forEach(u => {
          u.socket.send(JSON.stringify({
            type: "SYSTEM_MESSAGE",
            payload: {
              roomId: roomId,
              message: `${finalUsername} joined the room`
            }
          }));
        });

      // USER LIST
      const roomUsers = allSockets
        .filter(u => u.roomId === roomId)
        .map(u => u.username);

      allSockets.filter(u => u.roomId === roomId).forEach(u => {
        u.socket.send(JSON.stringify({
          type: "USER_LIST",
          payload: {
            roomId,
            users: roomUsers
          }
        }))
      })
    }

    // SEND MESSAGE
    if (message.type === "SEND_MESSAGE") {
      const user = allSockets.find(u => u.socket === socket);
      if (!user) return;

      allSockets
        .filter(u => u.roomId === user.roomId)
        .forEach(u => {
          u.socket.send(JSON.stringify({
            type: "NEW_MESSAGE",
            payload: {
              roomId: user.roomId,
              sender: user.username,
              message: message.payload.message,
              timestamp: Date.now()
            }
          }));
        });
    }
  });

  // DISCONNECT
  socket.on("close", () => {
    const user = allSockets.find(u => u.socket === socket);
    if (!user) return;

    allSockets = allSockets.filter(u => u.socket !== socket);

    // SYSTEM MESSAGE
    allSockets
      .filter(u => u.roomId === user.roomId)
      .forEach(u => {
        u.socket.send(JSON.stringify({
          type: "SYSTEM_MESSAGE",
          payload: {
            roomId: user.roomId,
            message: `${user.username} left the room`
          }
        }));
      });

    // USER LIST
    const roomUsers = allSockets
      .filter(u => u.roomId === user.roomId)
      .map(u => u.username);

    allSockets
      .filter(u => u.roomId === user.roomId)
      .forEach(u => {
        u.socket.send(JSON.stringify({
          type: "USER_LIST",
          payload: {
            roomId: user.roomId,
            users: roomUsers
          }
        }));
      });
  });
});

console.log("WebSocket server running on ws://localhost:8080");
