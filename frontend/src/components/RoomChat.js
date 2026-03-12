import React, { useState, useEffect, useRef } from "react";
import io from "socket.io-client";
import "../style/RoomChat.css";

// Global socket
const socket = io("http://localhost:5000");

function RoomChat({ room, setCurrentPage, currentUser }) {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const chatEndRef = useRef(null);

  // Scroll to latest message
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Join room on first render
  useEffect(() => {
    if (!room) return;

    socket.emit("join_room", room);

    socket.on("receive_message", (data) => {
      setChat((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, [room]);

  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  const sendMessage = () => {
    if (!message.trim()) return;

    const messageData = {
      room,
      author: currentUser,
      message,
    };

    socket.emit("send_message", messageData);
    setChat((prev) => [...prev, messageData]);
    setMessage("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="chat-room-page">
      <button className="back-btn" onClick={() => setCurrentPage("studyroom")}>
        ← Back to Rooms
      </button>

      <h2 className="room-title">📚 Room: {room}</h2>

      <div className="chat-messages">
        {chat.map((msg, index) => (
          <p
            key={index}
            className={msg.author === currentUser ? "own-msg" : "other-msg"}
          >
            <b>{msg.author}</b>: {msg.message}
          </p>
        ))}
        <div ref={chatEndRef} />
      </div>

      <div className="chat-input-area">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default RoomChat;