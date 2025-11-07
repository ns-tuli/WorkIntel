import React from 'react';

const ChatSidebar = ({ chats, activeChat, onChatSelect }) => {
  return (
    <div className="flex h-full w-80 flex-col border-r border-gray-200 bg-white">
      <div className="border-b border-gray-200 p-4">
        <div className="relative">
          <input
            type="search"
            placeholder="Search conversations..."
            className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-2 pl-10 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <svg
            className="absolute left-3 top-2.5 h-4 w-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-2">
          {chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => onChatSelect(chat)}
              className={`flex w-full items-start gap-3 rounded-lg p-3 text-left transition-colors ${
                activeChat?.id === chat.id
                  ? 'bg-primary/10'
                  : 'hover:bg-gray-50'
              }`}
            >
              <div className="relative">
                <div className="size-10 rounded-full bg-gray-100">
                  <img
                    src={chat.avatar}
                    alt={chat.name}
                    className="size-full rounded-full object-cover"
                  />
                </div>
                {chat.online && (
                  <div className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-white bg-green-400" />
                )}
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-gray-900">{chat.name}</p>
                  <span className="text-xs text-gray-500">{chat.lastMessageTime}</span>
                </div>
                <p className="mt-1 truncate text-sm text-gray-500">
                  {chat.lastMessage}
                </p>
                {(chat.unread || chat.requirementsPending) && (
                  <div className="mt-1 flex items-center gap-2">
                    {chat.unread > 0 && (
                      <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-white">
                        {chat.unread}
                      </span>
                    )}
                    {chat.requirementsPending && (
                      <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-700">
                        Requirements Update
                      </span>
                    )}
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatSidebar;