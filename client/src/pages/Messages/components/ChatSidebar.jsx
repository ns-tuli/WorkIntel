import React, { useState } from 'react';
import { Send } from 'lucide-react';

export default function MessagingApp() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hey! How are you?", sender: "other" },
    { id: 2, text: "I'm doing great! Just finished a project.", sender: "user" },
    { id: 3, text: "That's awesome! What was it about?", sender: "other" },
    { id: 4, text: "A messaging interface component", sender: "user" },
    { id: 5, text: "Nice! Can I see it?", sender: "other" },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        text: input,
        sender: messages.length % 2 === 0 ? "other" : "user"
      }]);
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[90vh] bg-gray-100">
      {/* Header */}
      

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={` px-4 py-2 rounded-2xl shadow-sm ${
                message.sender === 'user'
                  ? 'bg-white rounded-br-sm'
                  : 'bg-white rounded-bl-sm'
              }`}
            >
              <p className="text-gray-800 text-sm">{message.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleSend}
            className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full transition-colors duration-200"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}