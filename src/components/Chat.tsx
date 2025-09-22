"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./button";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const fakeReplies: string[] = [
  "Hi there 👋, how can I help you?",
  "Sure! Here’s something interesting…",
  "Why did the scarecrow win an award? Because he was outstanding in his field 😅",
];

const FakeQuestion: string[] = ["HI", "Can we start a new survey"];

export default function ChatBox() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>("");
  const [replyIndex, setReplyIndex] = useState(0);

  const handleSend = (Text:string) => {
    setInput("")
    if (!Text.trim()) return;

    setMessages((prev) => [...prev, { role: "user", content: Text }]);

    const reply = fakeReplies[replyIndex % fakeReplies.length];
    setReplyIndex((i) => i + 1);

    let i = 0;
    const interval = setInterval(() => {
      i++;
      setMessages((prev) => {
        const withoutLast = prev.slice(0, -1);
        const last = prev[prev.length - 1];
        if (last?.role === "assistant") {
          return [
            ...withoutLast,
            { role: "assistant", content: reply.slice(0, i) },
          ];
        } else {
          return [...prev, { role: "assistant", content: reply.slice(0, i) }];
        }
      });
      if (i >= reply.length) clearInterval(interval);
    }, 50);

    setInput("");
  };

  useEffect(() => {
    let messageIndex = 0

    const typeNextMessage = () => {
      if (messageIndex >= FakeQuestion.length) return
      const text = FakeQuestion[messageIndex]
      let i = 0

      const typingInterval = setInterval(() => {
        i++
        setInput(text.slice(0, i)) 
        if (i >= text.length) {
          clearInterval(typingInterval)
          setTimeout(() => {
            console.log('working')
            handleSend(text)
            messageIndex++
            typeNextMessage()
          }, 500)
        }
      }, 100)
    }

    typeNextMessage()
  }, [])

  return (
    <motion.div
      className="md:min-w-xl bg-primary shadow-xl p-4 border border-black/30 rounded-lg space-y-4"
      initial={{ filter: "blur(10px)", opacity: 0, y: 50 }}
      animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
      transition={{
        duration: 1,
        staggerChildren: 0.2,
      }}
    >
      {/* Chat window */}
      <div className="h-80 overflow-y-auto p-2 rounded flex flex-col gap-4">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-2 rounded ${
              m.role === "user"
                ? "bg-blue-100/60 text-blue-900 self-end text-right"
                : "bg-neutral-100/90 text-black self-start text-left"
            }`}
          >
            {m.content}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          className="flex-1 border border-black/30 rounded p-2 outline-none pointer-events-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
        />
        <Button
          className="px-4 py-2 text-white rounded pointer-events-none"
        >
          Send
        </Button>
      </div>
    </motion.div>
  );
}
