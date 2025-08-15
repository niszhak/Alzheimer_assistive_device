import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  MessageSquare, 
  Clock, 
  AlertTriangle, 
  Activity, 
  Battery,
  Shield,
  Heart,
  Mic,
  User
} from 'lucide-react';
import { Patient } from '../types';
import DeviceStatusPanel from '../components/DeviceStatusPanel';

interface DashboardProps {
  patient: Patient | null;
}

const Dashboard: React.FC<DashboardProps> = ({ patient }) => {
  const mockDeviceStatus = {
    batteryLevel: 87,
    connectionStatus: 'online' as const,
    lastSeen: '2 minutes ago',
    gpsEnabled: true,
    fallDetectionEnabled: true
  };

  if (!patient) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-orange-700 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl font-bold text-orange-900 mb-2">CareConnect</h1>
        <p className="text-lg text-orange-700">Monitoring {patient.basicInfo.fullName}</p>
        <div className="flex items-center justify-center space-x-2 mt-2">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-yellow-100 to-orange-100">
            {patient.basicInfo.profilePhoto ? (
              <img 
                src={patient.basicInfo.profilePhoto} 
                alt={patient.basicInfo.fullName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <User className="text-orange-600" size={20} />
              </div>
            )}
          </div>
          <div className="text-left">
            <p className="text-sm font-medium text-orange-900">{patient.basicInfo.fullName}</p>
            <p className="text-xs text-orange-600">Age {patient.basicInfo.age}</p>
          </div>
        </div>
      </motion.div>

      {/* Status Cards */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6"
      >
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white rounded-2xl p-4 shadow-md border-l-4 border-green-400"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-700 font-medium">Device Status</p>
              <p className="text-2xl font-bold text-green-600 capitalize">{mockDeviceStatus.connectionStatus}</p>
            </div>
            <Shield className="text-green-500" size={32} />
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white rounded-2xl p-4 shadow-md border-l-4 border-yellow-400"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-700 font-medium">Battery Level</p>
              <p className="text-2xl font-bold text-orange-600">{mockDeviceStatus.batteryLevel}%</p>
            </div>
            <Battery className="text-yellow-500" size={32} />
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white rounded-2xl p-4 shadow-md border-l-4 border-blue-400"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-700 font-medium">Alzheimer's Stage</p>
              <p className="text-2xl font-bold text-blue-600 capitalize">{patient.medicalInfo.alzheimerStage}</p>
            </div>
            <Heart className="text-blue-500" size={32} />
          </div>
        </motion.div>
      </motion.div>

      {/* Device Status Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <DeviceStatusPanel deviceStatus={mockDeviceStatus} />
      </motion.div>

      {/* Quick Actions */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link 
            to="/profile" 
            className="block bg-gradient-to-br from-purple-100 to-purple-200 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200"
          >
            <User className="text-purple-600 mb-3" size={32} />
            <h3 className="font-semibold text-orange-900 text-lg">Patient Profile</h3>
            <p className="text-orange-700 text-sm">Complete medical & care info</p>
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link 
            to="/gps" 
            className="block bg-gradient-to-br from-yellow-100 to-yellow-200 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200"
          >
            <MapPin className="text-orange-600 mb-3" size={32} />
            <h3 className="font-semibold text-orange-900 text-lg">GPS Tracking</h3>
            <p className="text-orange-700 text-sm">Live location & safe zones</p>
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link 
            to="/messaging" 
            className="block bg-gradient-to-br from-orange-100 to-orange-200 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 relative"
          >
            <MessageSquare className="text-orange-600 mb-3" size={32} />
            <h3 className="font-semibold text-orange-900 text-lg">Messages</h3>
            <p className="text-orange-700 text-sm">Voice & text communication</p>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
              3
            </div>
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link 
            to="/reminders" 
            className="block bg-gradient-to-br from-yellow-100 to-orange-100 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200"
          >
            <Clock className="text-orange-600 mb-3" size={32} />
            <h3 className="font-semibold text-orange-900 text-lg">Reminders</h3>
            <p className="text-orange-700 text-sm">Medications & appointments</p>
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link 
            to="/emergency" 
            className="block bg-gradient-to-br from-red-100 to-orange-200 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200"
          >
            <AlertTriangle className="text-red-600 mb-3" size={32} />
            <h3 className="font-semibold text-orange-900 text-lg">Emergency</h3>
            <p className="text-orange-700 text-sm">Alert system & contacts</p>
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link 
            to="/monitoring" 
            className="block bg-gradient-to-br from-yellow-100 to-yellow-200 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200"
          >
            <Activity className="text-orange-600 mb-3" size={32} />
            <h3 className="font-semibold text-orange-900 text-lg">Monitoring</h3>
            <p className="text-orange-700 text-sm">Health & activity tracking</p>
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link 
            to="/voice" 
            className="block bg-gradient-to-br from-orange-100 to-yellow-200 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200"
          >
            <Mic className="text-orange-600 mb-3" size={32} />
            <h3 className="font-semibold text-orange-900 text-lg">Voice Assistant</h3>
            <p className="text-orange-700 text-sm">Personalized voice commands</p>
          </Link>
        </motion.div>
      </motion.div>

      {/* Today's Schedule Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl p-6 shadow-md"
      >
        <h2 className="text-xl font-bold text-orange-900 mb-4">Today's Schedule</h2>
        <div className="space-y-3">
          {patient.personalizedCare.dailyRoutine.slice(0, 3).map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className={`flex items-center justify-between p-3 rounded-lg ${
                item.priority === 'high' ? 'bg-red-50 border-l-4 border-red-400' :
                item.priority === 'medium' ? 'bg-yellow-50 border-l-4 border-yellow-400' :
                'bg-green-50 border-l-4 border-green-400'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Clock size={16} className="text-orange-600" />
                <div>
                  <span className="font-medium text-orange-900">{item.time}</span>
                  <p className="text-sm text-orange-700">{item.activity}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                item.priority === 'high' ? 'bg-red-100 text-red-800' :
                item.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                'bg-green-100 text-green-800'
              }`}>
                {item.priority}
              </span>
            </motion.div>
          ))}
        </div>
        <Link 
          to="/reminders"
          className="block text-center mt-4 text-orange-600 hover:text-orange-700 font-medium"
        >
          View Full Schedule →
        </Link>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl p-6 shadow-md"
      >
        <h2 className="text-xl font-bold text-orange-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {[
            { type: 'medication', message: 'Morning medication taken', time: '2 min ago', color: 'bg-green-400' },
            { type: 'location', message: 'Entered safe zone: Home', time: '15 min ago', color: 'bg-blue-400' },
            { type: 'communication', message: 'Voice message received', time: '1 hour ago', color: 'bg-yellow-400' },
            { type: 'health', message: 'Daily vitals recorded', time: '2 hours ago', color: 'bg-purple-400' }
          ].map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="flex items-center justify-between p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 ${activity.color} rounded-full`}></div>
                <span className="text-orange-800">{activity.message}</span>
              </div>
              <span className="text-sm text-orange-600">{activity.time}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;