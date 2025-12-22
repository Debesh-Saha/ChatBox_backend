<h1 align="center">💬 ChatBox – Backend</h1>

<p align="center">
  <b>A room-based real-time chat server built to learn WebSockets</b><br/>
  <sub>Node.js • TypeScript • WebSocket</sub>
</p>

<p align="center">
  ⚡ Real-time • 🏠 Room-based • 👤 No Auth • 🎯 Learning Project
</p>

---

## 🧠 About The Project

**ChatBox Backend** is a simple yet complete WebSocket-based chat server.  
The goal of this project is to **understand real-time communication**, **room isolation**, and **live user state management** using WebSockets.

No database. No authentication.  
Just pure real-time logic 🚀

---

## ✨ Features

### 🏠 Room-Based Chat
- Create or join chat rooms using a **unique Room ID**
- Messages are **scoped to a room**
- Automatic room cleanup on disconnect

### 👤 Temporary User Identity
- Users join with a **nickname**
- No authentication required
- Nicknames are **unique per room**
  - Auto-suffix added on conflict

### ⚡ Real-Time Messaging
- Text-based messages via WebSockets
- Message includes:
  - Sender name
  - Message text
  - Timestamp
- Messages broadcast **only to room members**

### 🔔 Join / Leave Notifications
- System messages:
  - `X joined the room`
  - `Y left the room`

### 👥 Online User List
- Live list of connected users
- Updates instantly on join/leave

---

## 🛠 Tech Stack

| Technology | Purpose |
|----------|---------|
| 🟢 Node.js | Runtime |
| 🔌 WebSocket (`ws`) | Real-time communication |
| 🔷 TypeScript | Type safety |

---

