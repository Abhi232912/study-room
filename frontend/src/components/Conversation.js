import { useState } from "react";
import "../style/conversation.css";

function Conversation({ acceptedUser, setCurrentPage }) {

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {

    if (input.trim() === "") return;

    const newMessage = {
      text: input,
      sender: "me"
    };

    setMessages([...messages, newMessage]);
    setInput("");
  };

  return (

    <div className="conversation-page">

      {/* HEADER */}
      <div className="chat-header">

        <button
          className="back-btn"
          onClick={() => setCurrentPage("livechat")}
        >
          ← Back
        </button>

        <h3>
          Chat with {acceptedUser?.name}
        </h3>

      </div>


      {/* CHAT AREA */}
      <div className="chat-box">

        {messages.length === 0 && (
          <p className="start-text">
            Start conversation with {acceptedUser?.name}
          </p>
        )}

        {messages.map((msg, index) => (

          <div
            key={index}
            className={`message ${msg.sender}`}
          >
            {msg.text}
          </div>

        ))}

      </div>


      {/* INPUT AREA */}
      <div className="chat-input">

        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={sendMessage}>
          Send
        </button>

      </div>

    </div>

  );
}

export default Conversation;