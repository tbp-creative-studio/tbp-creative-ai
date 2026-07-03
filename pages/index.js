import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message) return;

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();

    setChat([...chat, { user: message }, { ai: data.reply }]);
    setMessage("");
  };

  const newChat = () => {
    setChat([]);
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>TBP Creative AI</h1>

      <button onClick={newChat}>New Chat</button>

      <div style={{ marginTop: 20 }}>
        {chat.map((c, i) => (
          <div key={i}>
            {c.user && <p><b>You:</b> {c.user}</p>}
            {c.ai && <p><b>AI:</b> {c.ai}</p>}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20 }}>
        <input
          style={{ padding: 8, width: "70%" }}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
        />
        <button onClick={sendMessage} style={{ padding: 8 }}>
          Send
        </button>
      </div>
    </div>
  );
          }
