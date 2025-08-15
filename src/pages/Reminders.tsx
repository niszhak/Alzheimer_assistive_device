import React, { useState } from 'react';
import { Clock, Plus, Bell, Pill, Calendar, Edit3 } from 'lucide-react';

const Reminders: React.FC = () => {
  const [reminders] = useState([
    { id: 1, title: 'Morning Medication', time: '8:00 AM', type: 'medication', completed: true },
    { id: 2, title: 'Doctor Appointment', time: '2:30 PM', type: 'appointment', completed: false },
    { id: 3, title: 'Evening Medication', time: '6:00 PM', type: 'medication', completed: false },
    { id: 4, title: 'Call Family', time: '7:00 PM', type: 'routine', completed: false },
  ]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'medication': return <Pill size={20} className="text-blue-500" />;
      case 'appointment': return <Calendar size={20} className="text-green-500" />;
      default: return <Bell size={20} className="text-orange-500" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'medication': return 'border-blue-400 bg-blue-50';
      case 'appointment': return 'border-green-400 bg-green-50';
      default: return 'border-orange-400 bg-orange-50';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-orange-900 mb-2">Reminders</h1>
        <p className="text-orange-700">Medications, appointments & routines</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-md text-center">
          <Clock className="text-orange-600 mx-auto mb-2" size={24} />
          <p className="text-2xl font-bold text-orange-900">4</p>
          <p className="text-sm text-orange-600">Today</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-md text-center">
          <Pill className="text-blue-500 mx-auto mb-2" size={24} />
          <p className="text-2xl font-bold text-blue-600">2</p>
          <p className="text-sm text-orange-600">Medications</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-md text-center">
          <Calendar className="text-green-500 mx-auto mb-2" size={24} />
          <p className="text-2xl font-bold text-green-600">1</p>
          <p className="text-sm text-orange-600">Appointments</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-md text-center">
          <Bell className="text-orange-500 mx-auto mb-2" size={24} />
          <p className="text-2xl font-bold text-orange-600">1</p>
          <p className="text-sm text-orange-600">Routines</p>
        </div>
      </div>

      {/* Add New Reminder */}
      <button className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-4 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2">
        <Plus size={24} />
        <span className="text-lg font-semibold">Add New Reminder</span>
      </button>

      {/* Today's Reminders */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <h2 className="text-xl font-bold text-orange-900 mb-4">Today's Schedule</h2>
        <div className="space-y-4">
          {reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`p-4 rounded-xl border-l-4 ${getTypeColor(reminder.type)} ${
                reminder.completed ? 'opacity-60' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getTypeIcon(reminder.type)}
                  <div>
                    <h3 className={`font-semibold ${reminder.completed ? 'line-through text-gray-600' : 'text-orange-900'}`}>
                      {reminder.title}
                    </h3>
                    <p className="text-sm text-orange-600">{reminder.time}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="text-orange-600 hover:text-orange-700">
                    <Edit3 size={18} />
                  </button>
                  <div className={`w-6 h-6 rounded-full border-2 ${
                    reminder.completed 
                      ? 'bg-green-400 border-green-400' 
                      : 'border-orange-300 hover:border-orange-400'
                  } transition-colors cursor-pointer`}>
                    {reminder.completed && (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule Overview */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <h2 className="text-xl font-bold text-orange-900 mb-4">Weekly Overview</h2>
        <div className="grid grid-cols-7 gap-2 text-center">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
            <div key={day} className="p-3 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg">
              <p className="text-sm font-medium text-orange-900 mb-2">{day}</p>
              <div className="space-y-1">
                <div className="w-2 h-2 bg-blue-400 rounded-full mx-auto"></div>
                <div className="w-2 h-2 bg-orange-400 rounded-full mx-auto"></div>
                {index === 2 && <div className="w-2 h-2 bg-green-400 rounded-full mx-auto"></div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reminders;