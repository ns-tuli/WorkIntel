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
    content:
      "Hey! I've just pushed the new feature branch. Can you review the PR when you have a moment?",
    time: "9:41 AM",
    type: "received",
  },
  {
    id: 2,
    sender: "Admin",
    content:
      "Of course! I'll take a look at it right away. Which components should I focus on first?",
    time: "9:43 AM",
    type: "sent",
  },
  {
    id: 3,
    sender: "Sarah Johnson",
    avatar: "SJ",
    content:
      "The authentication flow and form validation components are the main changes. I've added comprehensive tests for both.",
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
    content:
      "Perfect, thanks for the demo! The validation looks smooth. I'll review the code and get back to you within an hour.",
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
        return "bg-emerald-500"; // for group chats
    }
  };

  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors duration-150 ${
        isActive ? "bg-white shadow-sm" : "hover:bg-white/60"
      }`}
    >
      <div className="relative">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium ${
            chat.isGroup
              ? "bg-gradient-to-r from-emerald-500 to-teal-600"
              : "bg-gradient-to-r from-violet-500 to-fuchsia-500"
          }`}
        >
          {chat.avatar}
        </div>
        {!chat.isGroup && (
          <div
            className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${getStatusColor(
              chat.status
            )}`}
          />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-gray-900 text-sm truncate">
            {chat.name}
          </h3>
          <span className="text-xs text-gray-400">{chat.time}</span>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-500 truncate">{chat.lastMessage}</p>
          {chat.unread > 0 && (
            <span className="min-w-5 h-4 rounded-full bg-emerald-500 text-white text-xs flex items-center justify-center px-1.5">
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
      className={`flex gap-3 mb-3 ${isSent ? "flex-row-reverse" : "flex-row"}`}
    >
      {!isSent && (
        <div className="w-8 h-8 rounded-full bg-linear-to-r from-violet-500 to-fuchsia-500 text-white flex items-center justify-center text-sm font-medium shrink-0">
          {message.avatar}
        </div>
      )}
      <div className={`flex flex-col ${isSent ? "items-end" : "items-start"}`}>
        <div
          className={`max-w-md px-4 py-2 rounded-2xl text-sm ${
            isSent
              ? "bg-emerald-500 text-white rounded-tr-none"
              : "bg-gray-50 text-gray-800 rounded-tl-none shadow-sm"
          }`}
        >
          {message.content}
          {message.attachment && (
            <div className="mt-2">
              <img
                src={message.attachment.url}
                alt={message.attachment.name}
                className="rounded-lg max-w-[250px] shadow-sm"
              />
            </div>
          )}
        </div>
        <span className="text-[11px] text-gray-400 mt-1">{message.time}</span>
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
    <div className="h-[calc(100vh-4rem)] flex bg-white rounded-lg overflow-hidden border border-gray-100 shadow-sm">
      {/* Left Sidebar */}
      <div className="w-80 flex flex-col border-r border-gray-100 bg-gray-50/30">
        {/* Search and New Chat */}
        <div className="p-4">
          <div className="relative mb-3">
            <input
              type="text"
              placeholder="Search messages..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-gray-100 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-gray-400" />
          </div>
          <button className="w-full px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 transition-colors duration-200 flex items-center justify-center gap-2 text-sm font-medium">
            <MessageSquare className="w-4 h-4" />
            <span>New Message</span>
          </button>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          <div className="py-1">
            <div className="px-4 py-2">
              <h3 className="text-[0.7rem] font-medium text-gray-400 uppercase tracking-wider">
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
          <div className="py-1">
            <div className="px-4 py-2">
              <h3 className="text-[0.7rem] font-medium text-gray-400 uppercase tracking-wider">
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
      <div className="flex-1 flex flex-col bg-white">
        {/* Chat Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-9 h-9 rounded-full bg-linear-to-r from-violet-500 to-fuchsia-500 text-white flex items-center justify-center text-sm font-medium">
                {activeChat.avatar}
              </div>
              {!activeChat.isGroup && (
                <div
                  className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${
                    activeChat.status === "online"
                      ? "bg-emerald-500"
                      : "bg-gray-400"
                  }`}
                />
              )}
            </div>
            <div>
              <h2 className="font-medium text-gray-900 text-sm">
                {activeChat.name}
              </h2>
              <p className="text-xs text-gray-500">
                {activeChat.isGroup ? activeChat.role : activeChat.lastSeen}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-1.5 hover:bg-gray-50 rounded-md transition-colors">
              <Phone className="w-4 h-4 text-gray-500" />
            </button>
            <button className="p-1.5 hover:bg-gray-50 rounded-md transition-colors">
              <Video className="w-4 h-4 text-gray-500" />
            </button>
            <button className="p-1.5 hover:bg-gray-50 rounded-md transition-colors">
              <Star className="w-4 h-4 text-gray-500" />
            </button>
            <button className="p-1.5 hover:bg-gray-50 rounded-md transition-colors">
              <MoreVertical className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {messages.map((message) => (
            <Message key={message.id} message={message} />
          ))}
        </div>

        {/* Message Input */}
        <div className="px-5 py-3 border-t border-gray-100 bg-white">
          <form
            onSubmit={handleSendMessage}
            className="flex items-center gap-3"
          >
            <div className="flex items-center gap-1">
              <button
                type="button"
                className="p-1.5 hover:bg-gray-50 rounded-md transition-colors"
              >
                <Smile className="w-4 h-4 text-gray-400" />
              </button>
              <button
                type="button"
                className="p-1.5 hover:bg-gray-50 rounded-md transition-colors"
              >
                <Paperclip className="w-4 h-4 text-gray-400" />
              </button>
              <button
                type="button"
                className="p-1.5 hover:bg-gray-50 rounded-md transition-colors"
              >
                <Image className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
            />
            <button
              type="submit"
              className="p-1.5 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminMessages;
