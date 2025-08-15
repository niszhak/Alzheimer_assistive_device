import React, { useState } from 'react';
import { Mic, Volume2, Settings, Globe, User, Play, Pause } from 'lucide-react';

const VoiceAssistant: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState('mom');
  const [selectedLanguage, setSelectedLanguage] = useState('english');

  const voices = [
    { id: 'mom', name: "Mom's Voice", description: 'Familiar and comforting' },
    { id: 'dad', name: "Dad's Voice", description: 'Strong and reassuring' },
    { id: 'caregiver', name: 'Primary Caregiver', description: 'Professional and kind' },
    { id: 'default', name: 'Default Assistant', description: 'Clear and neutral' },
  ];

  const languages = [
    { id: 'english', name: 'English', flag: '🇺🇸' },
    { id: 'spanish', name: 'Español', flag: '🇪🇸' },
    { id: 'french', name: 'Français', flag: '🇫🇷' },
    { id: 'german', name: 'Deutsch', flag: '🇩🇪' },
  ];

  const commonCommands = [
    'What time is it?',
    'Call my daughter',
    'Remind me to take medication',
    'Where am I?',
    'Play calming music',
    'Help me',
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-orange-900 mb-2">Voice Assistant</h1>
        <p className="text-orange-700">Personalized voice commands & responses</p>
      </div>

      {/* Voice Control */}
      <div className="bg-white rounded-2xl p-8 shadow-md text-center">
        <div className="mb-6">
          <button 
            onClick={() => setIsListening(!isListening)}
            className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
              isListening 
                ? 'bg-gradient-to-br from-red-400 to-red-500 animate-pulse' 
                : 'bg-gradient-to-br from-yellow-400 to-orange-400 hover:scale-105'
            }`}
          >
            <Mic className="text-white" size={32} />
          </button>
        </div>
        <h2 className="text-xl font-bold text-orange-900 mb-2">
          {isListening ? 'Listening...' : 'Tap to Speak'}
        </h2>
        <p className="text-orange-600">
          {isListening 
            ? 'Say your command clearly' 
            : 'Voice commands are ready'
          }
        </p>
      </div>

      {/* Voice Selection */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-orange-900">Voice Settings</h2>
          <User className="text-orange-600" size={24} />
        </div>
        
        <div className="space-y-3">
          {voices.map((voice) => (
            <div
              key={voice.id}
              onClick={() => setSelectedVoice(voice.id)}
              className={`p-4 rounded-xl cursor-pointer transition-all duration-200 ${
                selectedVoice === voice.id
                  ? 'bg-gradient-to-r from-yellow-100 to-orange-100 border-2 border-orange-400'
                  : 'bg-gray-50 hover:bg-yellow-50 border-2 border-transparent'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-orange-900">{voice.name}</h3>
                  <p className="text-sm text-orange-600">{voice.description}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-lg hover:shadow-lg transition-all duration-200">
                    <Play size={14} />
                  </button>
                  {selectedVoice === voice.id && (
                    <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Language Selection */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-orange-900">Language Support</h2>
          <Globe className="text-orange-600" size={24} />
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {languages.map((lang) => (
            <div
              key={lang.id}
              onClick={() => setSelectedLanguage(lang.id)}
              className={`p-4 rounded-xl cursor-pointer text-center transition-all duration-200 ${
                selectedLanguage === lang.id
                  ? 'bg-gradient-to-br from-yellow-100 to-orange-100 border-2 border-orange-400'
                  : 'bg-gray-50 hover:bg-yellow-50 border-2 border-transparent'
              }`}
            >
              <div className="text-2xl mb-2">{lang.flag}</div>
              <h3 className="font-semibold text-orange-900">{lang.name}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* Common Commands */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-orange-900">Quick Commands</h2>
          <Volume2 className="text-orange-600" size={24} />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {commonCommands.map((command, index) => (
            <button
              key={index}
              className="p-4 text-left bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl hover:from-yellow-100 hover:to-orange-100 transition-all duration-200 border border-yellow-200 hover:border-orange-300"
            >
              <div className="flex items-center space-x-3">
                <Mic className="text-orange-600" size={16} />
                <span className="text-orange-900 font-medium">"{command}"</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Voice Training */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-orange-900">Voice Training</h2>
          <Settings className="text-orange-600" size={24} />
        </div>
        
        <div className="space-y-4">
          <p className="text-orange-700">
            Improve voice recognition accuracy by training the system with your loved one's voice patterns.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button className="p-4 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-xl hover:shadow-lg transition-all duration-200">
              <Mic className="mx-auto mb-2" size={20} />
              <span className="block text-sm font-medium">Start Training Session</span>
            </button>
            <button className="p-4 bg-gradient-to-r from-orange-400 to-red-400 text-white rounded-xl hover:shadow-lg transition-all duration-200">
              <Volume2 className="mx-auto mb-2" size={20} />
              <span className="block text-sm font-medium">Test Voice Response</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceAssistant;