import React, { useState, useEffect, useRef } from "react";
import { MessageCircle, Send, X, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";
import { API } from "../api/mockApi";
import "../style.css";
const LiveChat = ({ user, otherUserId, otherUserName, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isEmergency, setIsEmergency] = useState(false);

  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  const prevMessageLengthRef = useRef(0);

  useEffect(() => {
    loadMessages();
    const interval = setInterval(loadMessages, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const container = chatContainerRef.current;
    if (!container) return;

    const { scrollTop, scrollHeight, clientHeight } = container;
    const isNearBottom = scrollHeight - scrollTop - clientHeight < 120;

    if (isNearBottom) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // Detect new messages and show notifications
  useEffect(() => {
    if (messages.length <= prevMessageLengthRef.current) {
      prevMessageLengthRef.current = messages.length;
      return;
    }

    // New messages arrived
    const newMessages = messages.slice(prevMessageLengthRef.current);

    newMessages.forEach((msg) => {
      // Skip own messages
      if (msg.senderId === user.id) return;

      const isUrgent = msg.isEmergency === true;

      toast.custom(
        (t) => (
          <div
            className={`
              flex items-start gap-3 p-4 rounded-xl shadow-xl border-l-4 max-w-sm
              transform transition-all duration-300
              ${
                isUrgent
                  ? "bg-red-50 border-red-600 text-red-950"
                  : "bg-indigo-50 border-indigo-600 text-indigo-950"
              }
            `}
          >
            <div className="flex-shrink-0 mt-0.5">
              {isUrgent ? (
                <AlertCircle className="w-6 h-6 text-red-600" />
              ) : (
                <MessageCircle className="w-6 h-6 text-indigo-600" />
              )}
            </div>

            <div className="flex-1">
              <p className="font-bold text-base">
                {isUrgent ? "URGENT MESSAGE" : "New Message"}
              </p>
              <p className="font-medium mt-1">
                <span className="text-gray-800">{msg.senderName}:</span>{" "}
                {msg.message.length > 90
                  ? msg.message.substring(0, 87) + "..."
                  : msg.message}
              </p>
              <p className="text-xs mt-2 opacity-75">
                {new Date(msg.timestamp).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ),
        {
          duration: isUrgent ? 14000 : 8000,
          position: "top-right",
        }
      );

      // Optional: different sound for emergency
      if (isUrgent) {
        new Audio("/sounds/emergency-alert.mp3")?.play().catch(() => {});
      }
    });

    prevMessageLengthRef.current = messages.length;
  }, [messages, user.id]);

  const loadMessages = async () => {
    try {
      const msgs = await API.getMessages(
        user.role === "patient" ? user.id : otherUserId,
        user.role === "doctor" ? user.id : otherUserId
      );
      setMessages(msgs || []);
    } catch (err) {
      console.error("Failed to load messages:", err);
    }
  };

  const send = async () => {
    if (!input.trim()) return;

    try {
      await API.sendMessage({
        patientId: user.role === "patient" ? user.id : otherUserId,
        doctorId: user.role === "doctor" ? user.id : otherUserId,
        senderId: user.id,
        senderName: user.name,
        message: input,
        isEmergency,
      });

      setInput("");
      setIsEmergency(false);
      loadMessages();
    } catch (err) {
      console.error("Failed to send message:", err);
    }
  };

  return (
    <div className="chat-panel">
      <button className="chat-close-btn" onClick={onClose}>
        <X className="w-6 h-6" />
      </button>

      <div className="chat-header">
        <div className="flex items-center gap-3">
          <MessageCircle className="w-6 h-6" />
          <span>Chat with {otherUserName}</span>
        </div>

        {user.role === "patient" && (
          <button
            onClick={() => setIsEmergency(!isEmergency)}
            className={`chat-emergency-btn ${isEmergency ? "active" : ""}`}
          >
            {isEmergency ? "Cancel Emergency" : "Mark Emergency"}
          </button>
        )}
      </div>

      <div ref={chatContainerRef} className="chat-messages flex flex-col">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${
              m.senderId === user.id ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`message-bubble ${
                m.isEmergency
                  ? "message-emergency"
                  : m.senderId === user.id
                  ? "message-from-user"
                  : "message-from-other"
              }`}
            >
              {m.isEmergency && (
                <div className="emergency-label">
                  <AlertCircle className="w-4 h-4" />
                  EMERGENCY
                </div>
              )}
              <p className="font-medium mb-1">{m.senderName}</p>
              <p>{m.message}</p>
              <p className="text-xs opacity-70 mt-2">{m.timestamp}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && send()}
          placeholder="Type your message..."
          className="flex-1 px-5 py-3 border rounded-full focus:ring-2 focus:ring-indigo-500 focus:outline-none text-base"
        />
        <button
          onClick={send}
          className="bg-indigo-600 text-white p-3 rounded-full hover:bg-indigo-700"
        >
          <Send className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default LiveChat;
