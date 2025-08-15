import React, { useState } from 'react';
import { Send, Mic, Volume2, MessageSquare } from 'lucide-react';

const Messaging: React.FC = () => {
  const [message, setMessage] = useState('');
  const [messages] = useState([
    { id: 1, text: 'Good morning! How are you feeling today?', sender: 'caregiver', time: '9:00 AM', type: 'text' },
    { id: 2, text: 'I feel good, thank you for asking', sender: 'patient', time: '9:05 AM', type: 'voice' },
    { id: 3, text: 'Remember to take your morning medication', sender: 'caregiver', time: '9:10 AM', type: 'text' },
    { id: 4, text: 'Okay, I will take it now', sender: 'patient', time: '9:15 AM', type: 'voice' },
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      // Handle message sending logic
      setMessage('');
    }
  };

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)]">
      <div className="text-center mb-4">
        <h1 className="text-2xl font-bold text-orange-900 mb-2">Messages</h1>
        <p className="text-orange-700">Voice & text communication</p>
      </div>

      {/* Communication Features */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 p-4 rounded-xl text-center">
          <Volume2 className="text-orange-600 mx-auto mb-2" size={24} />
          <p className="text-sm font-medium text-orange-900">Text-to-Voice</p>
          <p className="text-xs text-orange-600">Your messages become voice</p>
        </div>
        <div className="bg-gradient-to-br from-orange-100 to-orange-200 p-4 rounded-xl text-center">
          <Mic className="text-orange-600 mx-auto mb-2" size={24} />
          <p className="text-sm font-medium text-orange-900">Voice-to-Text</p>
          <p className="text-xs text-orange-600">Voice messages transcribed</p>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="p-4 bg-gradient-to-r from-yellow-400 to-orange-400 text-white">
          <div className="flex items-center space-x-2">
            <MessageSquare size={20} />
            <span className="font-medium">Patient Communication</span>
          </div>
        </div>

        {/* Messages */}
        <div className="p-4 h-96 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'caregiver' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs px-4 py-3 rounded-2xl ${
                  msg.sender === 'caregiver'
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white'
                    : 'bg-gradient-to-r from-yellow-100 to-orange-100 text-orange-900'
                }`}
              >
                <div className="flex items-center space-x-2 mb-1">
                  {msg.type === 'voice' && (
                    <Mic size={14} className={msg.sender === 'caregiver' ? 'text-white' : 'text-orange-600'} />
                  )}
                  <span className="text-sm font-medium">
                    {msg.sender === 'caregiver' ? 'You' : 'Patient'}
                  </span>
                </div>
                <p className="text-sm">{msg.text}</p>
                <p className={`text-xs mt-1 ${
                  msg.sender === 'caregiver' ? 'text-yellow-100' : 'text-orange-600'
                }`}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-yellow-100">
          <div className="flex space-x-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message..."
              className="flex-1 px-4 py-3 bg-yellow-50 border border-yellow-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-orange-900 placeholder-orange-500"
            />
            <button
              onClick={handleSendMessage}
              className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-4 py-3 rounded-xl hover:shadow-lg transition-all duration-200"
            >
              <Send size={18} />
            </button>
            <button className="bg-gradient-to-r from-orange-400 to-red-400 text-white px-4 py-3 rounded-xl hover:shadow-lg transition-all duration-200">
              <Mic size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messaging;