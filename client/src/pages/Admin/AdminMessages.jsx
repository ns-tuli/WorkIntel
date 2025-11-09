import React, { useState } from "react";
import {
  Search,
  MessageSquare,
  Phone,
  Video,
  Image,
  Paperclip,
  Send,
  Smile,
  MoreVertical,
  Star,
} from "lucide-react";

// Sample data (in a real app, this would come from an API)
const teamMembers = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Frontend Developer",
    avatar: "SJ",
    status: "online",
    lastSeen: "Active now",
    lastMessage: "Can we push the PR today?",
    time: "2m ago",
    unread: 3,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Backend Developer",
    avatar: "MC",
    status: "offline",
    lastSeen: "Last seen 32m ago",
    lastMessage: "Investigating the server logs now, will update soon",
    time: "32m ago",
    unread: 0,
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "UI/UX Designer",
    avatar: "ED",
    status: "online",
    lastSeen: "Active now",
    lastMessage: "Added updated mockups to Figma",
    time: "1h ago",
    unread: 1,
  },
  {
    id: 4,
    name: "Development Team",
    role: "Group • 8 members",
    avatar: "DT",
    status: "group",
    lastMessage: "Alex: Updated the sprint board",
    time: "2h ago",
    unread: 5,
    isGroup: true,
  },
  {
    id: 5,
    name: "Design Team",
    role: "Group • 5 members",
    avatar: "DS",
    status: "group",
    lastMessage: "Emma: New brand guidelines attached",
    time: "3h ago",
    unread: 0,
    isGroup: true,
  },
];

const messages = [
  {
    id: 1,
    sender: "Sarah Johnson",
    avatar: "SJ",
    content: "Hey! I've just pushed the new feature branch. Can you review the PR when you have a moment?",
    time: "9:41 AM",
    type: "received",
  },
  {
    id: 2,
    sender: "Admin",
    content: "Of course! I'll take a look at it right away. Which components should I focus on first?",
    time: "9:43 AM",
    type: "sent",
  },
  {
    id: 3,
    sender: "Sarah Johnson",
    avatar: "SJ",
    content: "The authentication flow and form validation components are the main changes. I've added comprehensive tests for both.",
    time: "9:45 AM",
    type: "received",
  },
  {
    id: 4,
    sender: "Sarah Johnson",
    avatar: "SJ",
    content: "Here's a quick demo of the new validation:",
    time: "9:45 AM",
    type: "received",
    attachment: {
      type: "image",
      url: "https://placehold.co/300x200",
      name: "validation-demo.gif",
    },
  },
  {
    id: 5,
    sender: "Admin",
    content: "Perfect, thanks for the demo! The validation looks smooth. I'll review the code and get back to you within an hour.",
    time: "9:48 AM",
    type: "sent",
  },
];

// Sidebar Chat List Item Component
const ChatListItem = ({ chat, isActive, onClick }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "online":
        return "bg-emerald-500";
      case "offline":
        return "bg-gray-400";
      default:
        return "bg-blue-500"; // for group chats
    }
  };

  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-4 p-4 cursor-pointer transition-colors duration-150 ${
        isActive
          ? "bg-blue-50 hover:bg-blue-100"
          : "hover:bg-gray-50"
      }`}
    >
      <div className="relative">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-medium ${
            chat.isGroup ? "bg-gradient-to-br from-blue-500 to-blue-600" : "bg-gradient-to-br from-purple-500 to-purple-600"
          }`}
        >
          {chat.avatar}
        </div>
        {!chat.isGroup && (
          <div
            className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(
              chat.status
            )}`}
          />
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 truncate">{chat.name}</h3>
          <span className="text-xs text-gray-500">{chat.time}</span>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
          {chat.unread > 0 && (
            <span className="min-w-[1.25rem] h-5 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center">
              {chat.unread}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// Message Component
const Message = ({ message }) => {
  const isSent = message.type === "sent";

  return (
    <div
      className={`flex gap-4 mb-4 ${
        isSent ? "flex-row-reverse" : "flex-row"
      }`}
    >
      {!isSent && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 text-white flex items-center justify-center text-sm font-medium flex-shrink-0">
          {message.avatar}
        </div>
      )}
      <div className={`flex flex-col ${isSent ? "items-end" : "items-start"}`}>
        <div
          className={`max-w-md px-4 py-2 rounded-2xl ${
            isSent
              ? "bg-blue-500 text-white rounded-tr-none"
              : "bg-gray-100 text-gray-900 rounded-tl-none"
          }`}
        >
          {message.content}
          {message.attachment && (
            <div className="mt-2">
              <img
                src={message.attachment.url}
                alt={message.attachment.name}
                className="rounded-lg max-w-[300px]"
              />
            </div>
          )}
        </div>
        <span className="text-xs text-gray-500 mt-1">{message.time}</span>
      </div>
    </div>
  );
};

// Main Chat Interface Component
const AdminMessages = () => {
  const [activeChat, setActiveChat] = useState(teamMembers[0]);
  const [messageInput, setMessageInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredChats = teamMembers.filter(
    (member) =>
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim()) return;
    // In a real app, this would send the message to the backend
    setMessageInput("");
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex bg-white rounded-xl overflow-hidden border border-gray-200">
      {/* Left Sidebar */}
      <div className="w-96 flex flex-col border-r border-gray-200">
        {/* Search and New Chat */}
        <div className="p-4 border-b border-gray-200">
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Search messages..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
          </div>
          <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 flex items-center justify-center gap-2">
            <MessageSquare className="w-5 h-5" />
            <span>New Message</span>
          </button>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          <div className="py-2">
            <div className="px-4 py-2">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Pinned
              </h3>
            </div>
            {filteredChats
              .filter((chat) => chat.isGroup)
              .map((chat) => (
                <ChatListItem
                  key={chat.id}
                  chat={chat}
                  isActive={activeChat.id === chat.id}
                  onClick={() => setActiveChat(chat)}
                />
              ))}
          </div>
          <div className="py-2">
            <div className="px-4 py-2">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Direct Messages
              </h3>
            </div>
            {filteredChats
              .filter((chat) => !chat.isGroup)
              .map((chat) => (
                <ChatListItem
                  key={chat.id}
                  chat={chat}
                  isActive={activeChat.id === chat.id}
                  onClick={() => setActiveChat(chat)}
                />
              ))}
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 text-white flex items-center justify-center font-medium">
                {activeChat.avatar}
              </div>
              {!activeChat.isGroup && (
                <div
                  className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                    activeChat.status === "online"
                      ? "bg-emerald-500"
                      : "bg-gray-400"
                  }`}
                />
              )}
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">{activeChat.name}</h2>
              <p className="text-sm text-gray-500">
                {activeChat.isGroup ? activeChat.role : activeChat.lastSeen}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Phone className="w-5 h-5 text-gray-500" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Video className="w-5 h-5 text-gray-500" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Star className="w-5 h-5 text-gray-500" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <MoreVertical className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <Message key={message.id} message={message} />
          ))}
        </div>

        {/* Message Input */}
        <div className="px-6 py-4 border-t border-gray-200">
          <form onSubmit={handleSendMessage} className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Smile className="w-5 h-5 text-gray-500" />
              </button>
              <button
                type="button"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Paperclip className="w-5 h-5 text-gray-500" />
              </button>
              <button
                type="button"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Image className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
            />
            <button
              type="submit"
              className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminMessages;
