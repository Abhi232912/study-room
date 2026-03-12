const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const studentRoutes = require("./routes/studentRoutes");
const connectionRoutes = require("./routes/connectionRoutes");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

app.use(cors());
app.use(express.json());
app.get("/students", (req, res) => {

  const sql = "SELECT * FROM students";

  db.query(sql, (err, result) => {

    if (err) {
      console.log(err);
      res.json([]);
      return;
    }

    res.json(result);

  });

  

});

app.use("/api", authRoutes);
app.use("/api", taskRoutes);
app.use("/api", studentRoutes);
app.use("/api", connectionRoutes);

io.on("connection", (socket) => {
  console.log("A user connected: " + socket.id);

  // Join a study room
  socket.on("joinRoom", (roomName, studentName) => {
    socket.join(roomName); // join socket.io room
    console.log(`${studentName} joined ${roomName}`);

    // Broadcast to other students in the room
    socket.to(roomName).emit("message", `${studentName} has joined the room`);
  });

  // Chat message event
  socket.on("sendMessage", ({ roomName, studentName, message }) => {
    io.to(roomName).emit("message", `${studentName}: ${message}`);
  });

  // Disconnect
  socket.on("disconnect", () => {
    console.log("User disconnected: " + socket.id);
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});


