const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

const { connectToMongoDB, generateHashedPassword } = require("./config");
const { userRoutes, chatRoutes, messageRoutes } = require("./routes");
const { notFound, errorHandler } = require("./middleware");
const { User } = require("./models");

const app = express(); // Use express js in our app
app.use(express.json()); // Accept JSON data
app.use(cors()); // Enable CORS for all routes
dotenv.config({ path: path.join(__dirname, "./.env") }); // Specify a custom path if your file containing environment variables is located elsewhere
connectToMongoDB(); // Connect to Database

app.use("/api/user", userRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/message", messageRoutes);

// --------------------------DEPLOYMENT------------------------------

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "./client/build")));

  app.get("*", (req, res) => {
    return res.sendFile(
      path.resolve(__dirname, "client", "build", "index.html")
    );
  });
} else {
  app.get("/", (req, res) => {
    res.send("API is running");
  });
}

// --------------------------DEPLOYMENT------------------------------

app.use(notFound); // Handle invalid routes
app.use(errorHandler);

const server = app.listen(process.env.PORT, () =>
  console.log(`Server started on PORT ${process.env.PORT}`)
);

const io = require("socket.io")(server, {
  cors: {
    origin: "http://localhost:3000",
  },
  pingTimeout: 60 * 1000,
});

io.on("connection", (socket) => {
  console.log("Connected to socket.io");
  let userData = null;

  socket.on("setup", (data) => {
    userData = data;
    console.log("User connected:", userData ? userData._id : "unknown");
    socket.join(userData._id);
    socket.emit("connected", { status: "connected", userId: userData._id });
  });

  socket.on("join chat", (room) => {
    socket.join(room);
    console.log("User joined room " + room);
    socket.emit("joined", { room: room, status: "success" });
  });

  socket.on("typing", (room) => {
    console.log("User typing in room:", room);
    socket.in(room).emit("typing", { room: room });
  });

  socket.on("stop typing", (room) => {
    console.log("User stopped typing in room:", room);
    socket.in(room).emit("stop typing", { room: room });
  });

  socket.on("new message", (newMessageRecieved) => {
    if (!newMessageRecieved.chat || !newMessageRecieved.chat[0]) {
      return console.log("chat not defined or empty");
    }
    
    let chat = newMessageRecieved.chat[0]; // Change it to object

    if (!chat.users) return console.log("chat.users not defined");

    console.log("New message received in chat:", chat._id);

    chat.users.forEach((user) => {
      if (user._id === newMessageRecieved.sender._id) return;

      socket.in(user._id).emit("message recieved", {
        message: newMessageRecieved,
        chatId: chat._id,
        senderId: newMessageRecieved.sender._id
      });
    });
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected");
    if (userData) {
      socket.leave(userData._id);
    }
  });
});
