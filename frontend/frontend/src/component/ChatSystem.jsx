import React, { useState } from 'react';
import { Send, ArrowLeft, MoreVertical, Phone, MapPin, Star } from 'lucide-react';

const ChatSystem = ({ user }) => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [newMessage, setNewMessage] = useState('');

  const chats = [
    {
      id: 1,
      name: 'Fresh Veggies Co.',
      lastMessage: 'Can you do ₹32/kg for onions?',
      time: '2m ago',
      unread: 2,
      avatar: 'FV',
      online: true,
      type: 'supplier'
    },
    {
      id: 2,
      name: 'Ramesh Kumar',
      lastMessage: 'Delivery confirmed for 3 PM',
      time: '15m ago',
      unread: 0,
      avatar: 'RK',
      online: false,
      type: 'vendor'
    },
    {
      id: 3,
      name: 'Quality Spice House',
      lastMessage: 'New stock arrived - premium quality',
      time: '1h ago',
      unread: 1,
      avatar: 'QS',
      online: true,
      type: 'supplier'
    }
  ];

  const messages = [
    {
      id: 1,
      text: 'Hi, I need 20kg onions. What\'s your best price?',
      sender: 'me',
      time: '10:30 AM',
      type: 'text'
    },
    {
      id: 2,
      text: 'Hello! Current rate is ₹35/kg for premium quality onions.',
      sender: 'other',
      time: '10:32 AM',
      type: 'text'
    },
    {
      id: 3,
      text: 'Can you do ₹32/kg for 20kg bulk order?',
      sender: 'me',
      time: '10:33 AM',
      type: 'text'
    },
    {
      id: 4,
      text: 'For 20kg, I can offer ₹33/kg. This is wholesale price.',
      sender: 'other',
      time: '10:35 AM',
      type: 'text'
    },
    {
      id: 5,
      text: 'Deal! When can you deliver?',
      sender: 'me',
      time: '10:36 AM',
      type: 'text'
    }
  ];

  const quickReplies = [
    'What\'s your best price?',
    'Can you deliver today?',
    'Deal!',
    'Send me details',
    'Not interested'
  ];

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Simulate sending message (extend as needed)
      setNewMessage('');
    }
  };

  if (selectedChat) {
    return (
      <div className="h-screen flex flex-col">
        {/* Chat Header */}
        <div className="bg-white border-b px-4 py-3 flex items-center space-x-3">
          <button
            onClick={() => setSelectedChat(null)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <div className="flex items-center space-x-3 flex-1">
            <div className="relative">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-medium">
                FV
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Fresh Veggies Co.</h3>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="h-3 w-3" />
                <span>Azadpur Mandi</span>
                <Star className="h-3 w-3 fill-current text-yellow-400" />
                <span>4.8</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Phone className="h-5 w-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <MoreVertical className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-lg ${
                  message.sender === 'me'
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-800 border'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender === 'me' ? 'text-orange-100' : 'text-gray-500'
                  }`}
                >
                  {message.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Replies */}
        <div className="px-4 py-2 bg-white border-t">
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {quickReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => setNewMessage(reply)}
                className="flex-shrink-0 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>

        {/* Message Input */}
        <div className="bg-white border-t px-4 py-3">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500"
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button
              onClick={handleSendMessage}
              className="p-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Messages</h2>

      <div className="space-y-3">
        {chats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => setSelectedChat(chat)}
            className="bg-white p-4 rounded-lg border hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-medium">
                  {chat.avatar}
                </div>
                {chat.online && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-gray-800">{chat.name}</h3>
                  <span className="text-xs text-gray-500">{chat.time}</span>
                </div>
                <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
              </div>
              {chat.unread > 0 && (
                <div className="bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {chat.unread}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatSystem;
