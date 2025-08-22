import React, { useState } from "react";
import { MessageSquare, X, Send, Hand, Headphones } from "lucide-react";

export default function ChatSupport() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState("");

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    // Here you would handle sending the message to your backend
    console.log("Message sent:", message);
    setMessage("");
  };

  return (
    <div className="fixed bottom-8 right-8 flex flex-col items-end z-40">
      {/* WhatsApp style floating button */}
      {!isChatOpen && (
        <button
          onClick={toggleChat}
          className="flex items-center gap-2 px-4 py-3 bg-[#075E54] text-white rounded-full shadow-lg hover:bg-[#075E54] transition-all"
        >
          <MessageSquare size={20} />
          <span>Hi, how can I help?</span>
        </button>
      )}

      {/* Chat box */}
      {isChatOpen && (
        <div className="w-80 bg-white rounded-lg shadow-xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-[#075E54] text-white p-4 flex justify-between items-center">
            <p className="text-center font-medium w-full">
              Our customer support team is here to answer your questions. Ask us
              anything!
            </p>
            <button
              onClick={toggleChat}
              className="text-white hover:text-gray-200"
            >
              <X size={20} />
            </button>
          </div>

          {/* Chat area */}
          <div className="h-64 p-4 overflow-y-auto bg-gray-50">
            {/* Support message */}
            <div className="flex items-start gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-orange-100 overflow-hidden flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                  <Headphones className="w-5 h-5 text-gray-600" />
                </div>
              </div>
              <div className="bg-white p-3 rounded-lg shadow-sm max-w-xs">
                <div className="flex items-center gap-1 mb-1">
                  <Hand size={16} className="text-[#075E54]" />
                  <span className="text-gray-600 font-medium">
                    Hi, how can I help?
                  </span>
                </div>
              </div>
            </div>

            {/* You can add more messages here */}
          </div>

          {/* Input area */}
          <div className="p-3 border-t">
            <form onSubmit={handleSendMessage} className="flex items-center">
              <input
                type="text"
                placeholder="Reply here..."
                className="flex-grow text-black bg-gray-100 rounded-l-full py-2 px-4 outline-none"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <a
                href="https://wa.me/+919913399602"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#075E54] text-white p-2 rounded-r-full"
              >
                <Send size={18} />
              </a>
            </form>
          </div>

          {/* WhatsApp contact button */}
          <div className="p-3 border-t bg-[#075E54] text-white flex items-center justify-center gap-2 cursor-pointer hover:bg-[#075E54]">
            <MessageSquare size={18} />
            <span>Hi, how can I help?</span>
          </div>
        </div>
      )}
    </div>
  );
}
