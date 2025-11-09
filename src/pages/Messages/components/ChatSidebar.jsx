import React, { useState } from 'react';
import { Send, Search } from 'lucide-react';

export default function MessagingApp() {
  // Mock conversations data
  const [conversations] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      avatar: "SJ",
      lastMessage: "That sounds great! Let's do it.",
      time: "2m ago",
      unread: 2,
      online: true,
      messages: [
        { id: 1, text: "Hey! How are you?", sender: "other", time: "10:30 AM" },
        { id: 2, text: "I'm doing great! Just finished a project.", sender: "user", time: "10:32 AM" },
        { id: 3, text: "That's awesome! What was it about?", sender: "other", time: "10:33 AM" },
        { id: 4, text: "A messaging interface component", sender: "user", time: "10:35 AM" },
        { id: 5, text: "Nice! Can I see it?", sender: "other", time: "10:36 AM" },
        { id: 6, text: "Sure, I'll send you the link", sender: "user", time: "10:37 AM" },
        { id: 7, text: "That sounds great! Let's do it.", sender: "other", time: "10:38 AM" },
      ]
    },
    {
      id: 2,
      name: "Mike Chen",
      avatar: "MC",
      lastMessage: "See you tomorrow!",
      time: "1h ago",
      unread: 0,
      online: true,
      messages: [
        { id: 1, text: "Hey, are we still on for the meeting?", sender: "other", time: "9:15 AM" },
        { id: 2, text: "Yes! 3 PM works for me", sender: "user", time: "9:20 AM" },
        { id: 3, text: "Perfect! I'll prepare the slides", sender: "other", time: "9:22 AM" },
        { id: 4, text: "Great, looking forward to it", sender: "user", time: "9:25 AM" },
        { id: 5, text: "See you tomorrow!", sender: "other", time: "9:30 AM" },
      ]
    },
    {
      id: 3,
      name: "Emily Davis",
      avatar: "ED",
      lastMessage: "Thanks for your help!",
      time: "3h ago",
      unread: 0,
      online: false,
      messages: [
        { id: 1, text: "Hi! Can you help me with the design?", sender: "other", time: "7:00 AM" },
        { id: 2, text: "Of course! What do you need?", sender: "user", time: "7:05 AM" },
        { id: 3, text: "I'm stuck on the color scheme", sender: "other", time: "7:07 AM" },
        { id: 4, text: "Let me send you some references", sender: "user", time: "7:10 AM" },
        { id: 5, text: "Thanks for your help!", sender: "other", time: "7:15 AM" },
      ]
    },
    {
      id: 4,
      name: "Alex Turner",
      avatar: "AT",
      lastMessage: "Got it, will do!",
      time: "5h ago",
      unread: 0,
      online: false,
      messages: [
        { id: 1, text: "Quick question about the API", sender: "other", time: "5:00 AM" },
        { id: 2, text: "Sure, what's up?", sender: "user", time: "5:02 AM" },
        { id: 3, text: "Which endpoint should I use for user data?", sender: "other", time: "5:03 AM" },
        { id: 4, text: "Use /api/users/profile", sender: "user", time: "5:05 AM" },
        { id: 5, text: "Got it, will do!", sender: "other", time: "5:06 AM" },
      ]
    },
    {
      id: 5,
      name: "Jessica Lee",
      avatar: "JL",
      lastMessage: "Sounds good to me!",
      time: "Yesterday",
      unread: 0,
      online: true,
      messages: [
        { id: 1, text: "Hey! Want to grab lunch?", sender: "other", time: "Yesterday 12:30 PM" },
        { id: 2, text: "Sure! Where do you want to go?", sender: "user", time: "Yesterday 12:35 PM" },
        { id: 3, text: "How about that new Italian place?", sender: "other", time: "Yesterday 12:40 PM" },
        { id: 4, text: "Sounds good to me!", sender: "user", time: "Yesterday 12:45 PM" },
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
        sender: "user",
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
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-3">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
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
                activeChat.id === conversation.id ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                {/* Avatar */}
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold">
                    {conversation.avatar}
                  </div>
                  {conversation.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>

                {/* Conversation Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900 truncate">
                      {conversation.name}
                    </h3>
                    <span className="text-xs text-gray-500">{conversation.time}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600 truncate">
                      {conversation.lastMessage}
                    </p>
                    {conversation.unread > 0 && (
                      <span className="ml-2 px-2 py-0.5 bg-blue-500 text-white text-xs rounded-full">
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
      <div className="flex-1 flex flex-col bg-gray-50">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 p-4 shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold">
                {activeChat.avatar}
              </div>
              {activeChat.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              )}
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-800">{activeChat.name}</h1>
              <p className="text-xs text-gray-500">
                {activeChat.online ? 'Active now' : 'Offline'}
              </p>
            </div>
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className="flex flex-col max-w-md">
                <div
                  className={`px-4 py-2 rounded-2xl shadow-sm ${
                    message.sender === 'user'
                      ? 'bg-blue-500 text-white rounded-br-sm'
                      : 'bg-white text-gray-800 rounded-bl-sm'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
                <span className={`text-xs text-gray-500 mt-1 ${
                  message.sender === 'user' ? 'text-right' : 'text-left'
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
    </div>
  );
}