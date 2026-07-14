import React, { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function ChatRoom() {
  const [messages, setMessages] = useState([]);
  const [user, setUser] = useState("");
  const [message, setMessage] = useState("");

  const bottomRef = useRef();

  useEffect(() => {
    fetch("http://localhost:5000/messages")
      .then((res) => res.json())
      .then((data) => setMessages(data));

    socket.on("message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("message");
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (user.trim() === "" || message.trim() === "") return;

    socket.emit("sendMessage", {
      user,
      message,
    });

    setMessage("");
  };

  return (
    <div className="chat-container">
      <h1>💬 Chat App</h1>

      <div className="messages">
        {messages.map((msg) => (
          <div className="chat-box" key={msg._id}>
            <strong>{msg.user}</strong>
            <p>{msg.message}</p>
          </div>
        ))}

        <div ref={bottomRef}></div>
      </div>

      <input
        placeholder="Your Name"
        value={user}
        onChange={(e) => setUser(e.target.value)}
      />

      <input
        placeholder="Type message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default ChatRoom;