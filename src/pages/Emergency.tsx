import React from 'react';
import { AlertTriangle, Phone, MapPin, Clock, Activity } from 'lucide-react';

const Emergency: React.FC = () => {
  const emergencyContacts = [
    { name: 'Dr. Smith (Primary)', phone: '(555) 123-4567', type: 'doctor' },
    { name: 'Sarah (Daughter)', phone: '(555) 234-5678', type: 'family' },
    { name: 'Emergency Services', phone: '911', type: 'emergency' },
  ];

  const recentAlerts = [
    { type: 'fall', time: '2 hours ago', location: 'Living Room', status: 'resolved' },
    { type: 'geo-fence', time: '1 day ago', location: 'Outside safe zone', status: 'resolved' },
    { type: 'medication', time: '3 days ago', location: 'Home', status: 'resolved' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-orange-900 mb-2">Emergency System</h1>
        <p className="text-orange-700">Quick response & alert management</p>
      </div>

      {/* Emergency Button */}
      <div className="bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl p-8 text-center shadow-lg">
        <AlertTriangle className="text-white mx-auto mb-4" size={48} />
        <h2 className="text-2xl font-bold text-white mb-2">Emergency Alert</h2>
        <p className="text-red-100 mb-6">Press and hold for 3 seconds to activate</p>
        <button className="bg-white text-red-600 font-bold py-4 px-8 rounded-2xl text-xl hover:bg-red-50 transition-all duration-200 transform hover:scale-105 shadow-lg">
          ACTIVATE EMERGENCY
        </button>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-md text-center">
          <Activity className="text-green-500 mx-auto mb-2" size={24} />
          <p className="text-lg font-bold text-green-600">Online</p>
          <p className="text-sm text-orange-600">Fall Detection</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-md text-center">
          <MapPin className="text-green-500 mx-auto mb-2" size={24} />
          <p className="text-lg font-bold text-green-600">Active</p>
          <p className="text-sm text-orange-600">GPS Tracking</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-md text-center">
          <Phone className="text-green-500 mx-auto mb-2" size={24} />
          <p className="text-lg font-bold text-green-600">Ready</p>
          <p className="text-sm text-orange-600">Auto-Call</p>
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <h2 className="text-xl font-bold text-orange-900 mb-4">Emergency Contacts</h2>
        <div className="space-y-3">
          {emergencyContacts.map((contact, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl"
            >
              <div className="flex items-center space-x-3">
                <Phone className="text-orange-600" size={20} />
                <div>
                  <h3 className="font-semibold text-orange-900">{contact.name}</h3>
                  <p className="text-sm text-orange-600">{contact.phone}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  contact.type === 'emergency' ? 'bg-red-100 text-red-600' :
                  contact.type === 'doctor' ? 'bg-blue-100 text-blue-600' :
                  'bg-green-100 text-green-600'
                }`}>
                  {contact.type}
                </span>
                <button className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200">
                  Call
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <h2 className="text-xl font-bold text-orange-900 mb-4">Recent Alerts</h2>
        <div className="space-y-3">
          {recentAlerts.map((alert, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  alert.type === 'fall' ? 'bg-red-400' :
                  alert.type === 'geo-fence' ? 'bg-yellow-400' :
                  'bg-blue-400'
                }`}></div>
                <div>
                  <h3 className="font-semibold text-orange-900 capitalize">{alert.type} Alert</h3>
                  <div className="flex items-center space-x-2 text-sm text-orange-600">
                    <MapPin size={12} />
                    <span>{alert.location}</span>
                    <Clock size={12} />
                    <span>{alert.time}</span>
                  </div>
                </div>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-xs font-medium">
                {alert.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Emergency;