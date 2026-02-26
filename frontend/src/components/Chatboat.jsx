import React, { useState } from "react";
import api from "../api/api";

export default function Chatboat() {
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    { from: "ai", text: "Ask Something..." },
  ]);

  const send = async () => {
    const text = prompt.trim();
    if (!text || loading) return;

    setPrompt("");
    setMessages((prev) => [...prev, { from: "user", text }]);
    setLoading(true);

    try {
      const res = await api.post("/api/ai/chat", { prompt: text });
      const reply = res.data?.reply || "No reply";

      setMessages((prev) => [...prev, { from: "ai", text: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { from: "ai", text: "something went wrong" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-50 bg-black text-white px-4 py-2 rounded-full shadow-lg"
      >
        {open ? "Close" : "Chat"}
      </button>

      {/* Chat Box */}
      {open && (
        <div className="fixed bottom-16 right-5 z-50 w-[92vw] max-w-sm bg-white border rounded-xl shadow-xl overflow-hidden">
          <div className="p-3 border-b font-semibold bg-gray-50">
            AI Chat (Groq)
          </div>

          <div className="h-64 p-3 overflow-y-auto space-y-2">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`px-3 py-2 rounded-xl text-sm max-w-[80%] whitespace-pre-wrap ${
                    m.from === "user"
                      ? "bg-black text-white"
                      : "bg-gray-100 text-gray-900"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-t">
            <input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Type message..."
              className="w-full border rounded-lg px-3 py-2 text-sm outline-none"
            />

            <button
              onClick={send}
              disabled={loading}
              className="mt-2 w-full bg-black text-white py-2 rounded-lg text-sm disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}