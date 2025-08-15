import React from 'react';
import { Activity, Heart, TrendingUp, Moon, Music, Brain } from 'lucide-react';

const Monitoring: React.FC = () => {
  const healthMetrics = [
    { label: 'Heart Rate', value: '72 BPM', trend: 'stable', color: 'text-red-500' },
    { label: 'Steps Today', value: '3,247', trend: 'up', color: 'text-blue-500' },
    { label: 'Sleep Quality', value: '85%', trend: 'up', color: 'text-purple-500' },
    { label: 'Stress Level', value: 'Low', trend: 'down', color: 'text-green-500' },
  ];

  const moodData = [
    { time: '9:00 AM', mood: 'happy', level: 85 },
    { time: '12:00 PM', mood: 'calm', level: 70 },
    { time: '3:00 PM', mood: 'anxious', level: 40 },
    { time: '6:00 PM', mood: 'content', level: 80 },
  ];

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'happy': return 'bg-yellow-400';
      case 'calm': return 'bg-blue-400';
      case 'anxious': return 'bg-red-400';
      case 'content': return 'bg-green-400';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-orange-900 mb-2">Health Monitoring</h1>
        <p className="text-orange-700">Comprehensive wellness tracking</p>
      </div>

      {/* Health Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {healthMetrics.map((metric, index) => (
          <div key={index} className="bg-white rounded-xl p-4 shadow-md">
            <div className="flex items-center justify-between mb-2">
              <Activity className={metric.color} size={20} />
              <TrendingUp size={16} className={`${
                metric.trend === 'up' ? 'text-green-500' :
                metric.trend === 'down' ? 'text-red-500' :
                'text-gray-500'
              }`} />
            </div>
            <p className="text-2xl font-bold text-orange-900">{metric.value}</p>
            <p className="text-sm text-orange-600">{metric.label}</p>
          </div>
        ))}
      </div>

      {/* Mood Tracking */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-orange-900">Mood & Stress Tracking</h2>
          <Brain className="text-orange-600" size={24} />
        </div>
        
        <div className="space-y-4">
          {moodData.map((entry, index) => (
            <div key={index} className="flex items-center space-x-4">
              <span className="text-sm font-medium text-orange-600 w-16">{entry.time}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-3 relative">
                <div 
                  className={`h-full rounded-full ${getMoodColor(entry.mood)}`}
                  style={{ width: `${entry.level}%` }}
                ></div>
              </div>
              <span className="text-sm font-medium text-orange-900 w-16 capitalize">{entry.mood}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Fall Detection Log */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <h2 className="text-xl font-bold text-orange-900 mb-4">Fall Detection History</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <span className="text-green-800">No falls detected</span>
            </div>
            <span className="text-sm text-green-600">Last 7 days</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <span className="text-yellow-800">Potential fall detected</span>
            </div>
            <span className="text-sm text-yellow-600">2 weeks ago</span>
          </div>
        </div>
      </div>

      {/* Comfort Soundscapes */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-orange-900">Comfort Soundscapes</h2>
          <Music className="text-orange-600" size={24} />
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { name: 'Ocean Waves', duration: '30 min', active: false },
            { name: 'Forest Birds', duration: '45 min', active: true },
            { name: 'Rain Sounds', duration: '60 min', active: false },
            { name: 'Classical Music', duration: '25 min', active: false },
            { name: 'Nature Mix', duration: '40 min', active: false },
            { name: 'Meditation', duration: '20 min', active: false },
          ].map((sound, index) => (
            <div key={index} className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
              sound.active 
                ? 'border-orange-400 bg-gradient-to-br from-yellow-50 to-orange-50' 
                : 'border-gray-200 bg-gray-50 hover:border-orange-300'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <Music size={16} className={sound.active ? 'text-orange-600' : 'text-gray-400'} />
                {sound.active && <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>}
              </div>
              <h3 className="font-medium text-orange-900 text-sm">{sound.name}</h3>
              <p className="text-xs text-orange-600">{sound.duration}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Sleep Monitoring */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-orange-900">Sleep Patterns</h2>
          <Moon className="text-orange-600" size={24} />
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">7.5h</p>
            <p className="text-sm text-orange-600">Last Night</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">85%</p>
            <p className="text-sm text-orange-600">Quality Score</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">2</p>
            <p className="text-sm text-orange-600">Interruptions</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Monitoring;