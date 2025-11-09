import React, { useState } from 'react';
import { Send, Search } from 'lucide-react';

export default function ClientMessages() {
  // Mock conversations data - Client perspective
  const [conversations] = useState([
    {
      id: 1,
      name: "TechSolutions Agency",
      avatar: "TS",
      lastMessage: "The authentication module is ready for review",
      time: "5m ago",
      unread: 3,
      online: true,
      projectName: "E-commerce Platform",
      messages: [
        { id: 1, text: "Hi! We've started working on the authentication system", sender: "provider", time: "10:30 AM" },
        { id: 2, text: "Great! When can I expect the first milestone?", sender: "client", time: "10:35 AM" },
        { id: 3, text: "We're targeting end of this week for the OAuth implementation", sender: "provider", time: "10:40 AM" },
        { id: 4, text: "Perfect. Keep me updated on the progress", sender: "client", time: "10:42 AM" },
        { id: 5, text: "Will do! I'll send daily status updates", sender: "provider", time: "10:45 AM" },
        { id: 6, text: "The authentication module is ready for review", sender: "provider", time: "11:20 AM" },
      ]
    },
    {
      id: 2,
      name: "FinTech Innovators",
      avatar: "FI",
      lastMessage: "Payment gateway integration completed",
      time: "1h ago",
      unread: 1,
      online: true,
      projectName: "Mobile Banking App",
      messages: [
        { id: 1, text: "We've completed the biometric authentication", sender: "provider", time: "9:00 AM" },
        { id: 2, text: "Excellent! Can you demo it in our next meeting?", sender: "client", time: "9:15 AM" },
        { id: 3, text: "Absolutely! I'll prepare a demo for tomorrow", sender: "provider", time: "9:20 AM" },
        { id: 4, text: "Payment gateway integration completed", sender: "provider", time: "10:30 AM" },
      ]
    },
    {
      id: 3,
      name: "John Developer",
      avatar: "JD",
      lastMessage: "I have a question about the requirements",
      time: "3h ago",
      unread: 0,
      online: false,
      projectName: "AI Chatbot Integration",
      messages: [
        { id: 1, text: "Hi! I've reviewed the project requirements", sender: "provider", time: "7:00 AM" },
        { id: 2, text: "Great! Do you have any questions?", sender: "client", time: "7:10 AM" },
        { id: 3, text: "I have a question about the requirements", sender: "provider", time: "7:15 AM" },
      ]
    },
    {
      id: 4,
      name: "Sarah Mobile Dev",
      avatar: "SM",
      lastMessage: "Budget proposal sent for your review",
      time: "5h ago",
      unread: 0,
      online: false,
      projectName: "iOS App Development",
      messages: [
        { id: 1, text: "I'd like to submit a proposal for your project", sender: "provider", time: "5:00 AM" },
        { id: 2, text: "Sure! Please send it over", sender: "client", time: "5:05 AM" },
        { id: 3, text: "Budget proposal sent for your review", sender: "provider", time: "5:10 AM" },
      ]
    },
    {
      id: 5,
      name: "AI Solutions Inc",
      avatar: "AI",
      lastMessage: "Project kickoff meeting scheduled",
      time: "Yesterday",
      unread: 0,
      online: true,
      projectName: "Machine Learning Pipeline",
      messages: [
        { id: 1, text: "Thank you for accepting our proposal!", sender: "provider", time: "Yesterday 2:00 PM" },
        { id: 2, text: "Looking forward to working with you", sender: "client", time: "Yesterday 2:10 PM" },
        { id: 3, text: "Project kickoff meeting scheduled", sender: "provider", time: "Yesterday 3:00 PM" },
      ]
    },
  ]);

  const [activeChat, setActiveChat] = useState(conversations[0]);
  const [messages, setMessages] = useState(conversations[0].messages);
  const [input, setInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleChatSelect = (conversation) => {
    setActiveChat(conversation);
    setMessages(conversation.messages);
    setInput('');
  };

  const handleSend = () => {
    if (input.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: input,
        sender: "client",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, newMessage]);
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.projectName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-[calc(100vh-8rem)] bg-gray-50 rounded-xl overflow-hidden shadow-sm ring-1 ring-gray-200">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search providers or projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map((conversation) => (
            <div
              key={conversation.id}
              onClick={() => handleChatSelect(conversation)}
              className={`p-4 border-b border-gray-100 cursor-pointer transition-colors hover:bg-gray-50 ${
                activeChat.id === conversation.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold shadow-md">
                    {conversation.avatar}
                  </div>
                  {conversation.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>

                {/* Conversation Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-gray-900 truncate text-sm">
                      {conversation.name}
                    </h3>
                    <span className="text-xs text-gray-500 flex-shrink-0">{conversation.time}</span>
                  </div>
                  <p className="text-xs text-blue-600 font-medium mb-1 truncate">
                    {conversation.projectName}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600 truncate">
                      {conversation.lastMessage}
                    </p>
                    {conversation.unread > 0 && (
                      <span className="ml-2 px-2 py-0.5 bg-blue-600 text-white text-xs rounded-full flex-shrink-0 font-bold">
                        {conversation.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold">
                  {activeChat.avatar}
                </div>
                {activeChat.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                )}
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">{activeChat.name}</h1>
                <p className="text-xs text-blue-600 font-medium">{activeChat.projectName}</p>
                <p className="text-xs text-gray-500">
                  {activeChat.online ? 'Active now' : 'Offline'}
                </p>
              </div>
            </div>
            <button className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-200">
              View Project
            </button>
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'client' ? 'justify-end' : 'justify-start'}`}
            >
              <div className="flex flex-col max-w-md">
                <div
                  className={`px-4 py-3 rounded-2xl shadow-sm ${
                    message.sender === 'client'
                      ? 'bg-blue-600 text-white rounded-br-sm'
                      : 'bg-white text-gray-800 rounded-bl-sm ring-1 ring-gray-200'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
                <span className={`text-xs text-gray-500 mt-1 ${
                  message.sender === 'client' ? 'text-right' : 'text-left'
                }`}>
                  {message.time}
                </span>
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
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={handleSend}
              className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

