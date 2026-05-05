import { useState } from "react";

export default function SupportPanel() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);

  const send = () => {
    if (!msg) return;

    setChat([...chat, { user: msg }, { bot: "I can help you with SkillSprint features 😊" }]);
    setMsg("");
  };

  return (
    <div>
      <h2>💬 Customer Support AI</h2>

      <div>
        {chat.map((c, i) => (
          <p key={i}>
            <b>{c.user ? "You" : "AI"}:</b> {c.user || c.bot}
          </p>
        ))}
      </div>

      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        placeholder="Ask me anything..."
      />
      <button onClick={send}>Send</button>
    </div>
  );
}
