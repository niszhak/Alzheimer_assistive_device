import React from 'react';
import { motion } from 'framer-motion';
import { Battery, Wifi, WifiOff, MapPin, Shield, AlertTriangle, Phone } from 'lucide-react';
import { DeviceStatus } from '../types';

interface DeviceStatusPanelProps {
  deviceStatus: DeviceStatus;
}

const DeviceStatusPanel: React.FC<DeviceStatusPanelProps> = ({ deviceStatus }) => {
  const getBatteryColor = (level: number) => {
    if (level > 50) return 'text-green-500';
    if (level > 20) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getConnectionIcon = (status: string) => {
    switch (status) {
      case 'online': return <Wifi className="text-green-500" size={20} />;
      case 'offline': return <WifiOff className="text-red-500" size={20} />;
      case 'removed': return <AlertTriangle className="text-orange-500" size={20} />;
      case 'disconnected': return <WifiOff className="text-gray-500" size={20} />;
      default: return <WifiOff className="text-gray-500" size={20} />;
    }
  };

  const getConnectionColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-600 bg-green-50';
      case 'offline': return 'text-red-600 bg-red-50';
      case 'removed': return 'text-orange-600 bg-orange-50';
      case 'disconnected': return 'text-gray-600 bg-gray-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-orange-900">Device Status</h2>
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${getConnectionColor(deviceStatus.connectionStatus)}`}>
          {deviceStatus.connectionStatus}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {/* Battery Level */}
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl text-center">
          <Battery className={`mx-auto mb-2 ${getBatteryColor(deviceStatus.batteryLevel)}`} size={24} />
          <p className="text-2xl font-bold text-orange-900">{deviceStatus.batteryLevel}%</p>
          <p className="text-sm text-orange-600">Battery</p>
        </div>

        {/* Connection Status */}
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl text-center">
          {getConnectionIcon(deviceStatus.connectionStatus)}
          <p className="text-sm font-bold text-orange-900 mt-2 capitalize">{deviceStatus.connectionStatus}</p>
          <p className="text-sm text-orange-600">Connection</p>
        </div>

        {/* GPS Status */}
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl text-center">
          <MapPin className={`mx-auto mb-2 ${deviceStatus.gpsEnabled ? 'text-green-500' : 'text-gray-400'}`} size={24} />
          <p className="text-sm font-bold text-orange-900">{deviceStatus.gpsEnabled ? 'Active' : 'Inactive'}</p>
          <p className="text-sm text-orange-600">GPS</p>
        </div>

        {/* Fall Detection */}
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl text-center">
          <Shield className={`mx-auto mb-2 ${deviceStatus.fallDetectionEnabled ? 'text-green-500' : 'text-gray-400'}`} size={24} />
          <p className="text-sm font-bold text-orange-900">{deviceStatus.fallDetectionEnabled ? 'Active' : 'Inactive'}</p>
          <p className="text-sm text-orange-600">Fall Detection</p>
        </div>
      </div>

      {/* Last Seen */}
      <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-4 rounded-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-orange-700">Last Seen</p>
            <p className="font-semibold text-orange-900">{deviceStatus.lastSeen}</p>
          </div>
          <div className="flex space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-2 rounded-lg hover:shadow-lg transition-all duration-200"
            >
              <Phone size={16} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-orange-400 to-red-400 text-white p-2 rounded-lg hover:shadow-lg transition-all duration-200"
            >
              <AlertTriangle size={16} />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Auto-Answer Status */}
      <div className="mt-4 p-4 bg-blue-50 rounded-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Phone className="text-blue-600" size={16} />
            <span className="text-sm font-medium text-blue-900">Auto-Answer Calls</span>
          </div>
          <div className="w-12 h-6 bg-green-400 rounded-full relative">
            <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5 shadow-sm"></div>
          </div>
        </div>
        <p className="text-xs text-blue-600 mt-1">Automatically answers calls in speaker mode</p>
      </div>
    </div>
  );
};

export default DeviceStatusPanel;