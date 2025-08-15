import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Plus, Settings, AlertCircle, Shield } from 'lucide-react';
import InteractiveMap from '../components/InteractiveMap';
import { GeofenceZone } from '../types';

const GPSTracking: React.FC = () => {
  const [safeZones, setSafeZones] = useState<GeofenceZone[]>([
    { id: '1', name: 'Home', latitude: 40.7128, longitude: -74.0060, radius: 100, active: true, color: '#10B981' },
    { id: '2', name: 'Hospital', latitude: 40.7589, longitude: -73.9851, radius: 50, active: true, color: '#3B82F6' },
    { id: '3', name: 'Park', latitude: 40.7831, longitude: -73.9712, radius: 75, active: false, color: '#F59E0B' },
  ]);

  const currentLocation = { lat: 40.7128, lng: -74.0060 };

  const handleAddZone = (zone: Omit<GeofenceZone, 'id'>) => {
    const newZone: GeofenceZone = {
      ...zone,
      id: Date.now().toString()
    };
    setSafeZones([...safeZones, newZone]);
  };

  const handleUpdateZone = (updatedZone: GeofenceZone) => {
    setSafeZones(safeZones.map(zone => 
      zone.id === updatedZone.id ? updatedZone : zone
    ));
  };

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <h1 className="text-2xl font-bold text-orange-900 mb-2">GPS Tracking</h1>
        <p className="text-orange-700">Real-time location monitoring</p>
      </motion.div>

      {/* Interactive Map */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <InteractiveMap
          currentLocation={currentLocation}
          geofenceZones={safeZones}
          onAddZone={handleAddZone}
          onUpdateZone={handleUpdateZone}
        />
      </motion.div>

      {/* Current Coordinates */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl p-6 shadow-md"
      >
        <h2 className="text-lg font-semibold text-orange-900 mb-4">Current Coordinates</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl text-center">
            <p className="text-orange-600 text-sm mb-1">Latitude</p>
            <p className="text-orange-900 font-bold text-lg">{currentLocation.lat.toFixed(6)}</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl text-center">
            <p className="text-orange-600 text-sm mb-1">Longitude</p>
            <p className="text-orange-900 font-bold text-lg">{currentLocation.lng.toFixed(6)}</p>
          </div>
        </div>
      </motion.div>

      {/* Safe Zones */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl p-6 shadow-md"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-orange-900">Safe Zones</h2>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-2 rounded-lg hover:shadow-lg transition-all duration-200"
          >
            <Plus size={20} />
          </motion.button>
        </div>

        <div className="space-y-3">
          {safeZones.map((zone, index) => (
            <motion.div 
              key={zone.id} 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl"
            >
              <div className="flex items-center space-x-3">
                <div 
                  className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: zone.color }}
                ></div>
                <div>
                  <h3 className="font-semibold text-orange-900">{zone.name}</h3>
                  <p className="text-sm text-orange-600">{zone.radius}m radius</p>
                  <p className="text-xs text-orange-500">
                    {zone.latitude.toFixed(4)}, {zone.longitude.toFixed(4)}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${zone.active ? 'bg-green-400' : 'bg-gray-300'}`}></div>
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-orange-600 hover:text-orange-700"
                >
                  <Settings size={18} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Recent Alerts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl p-6 shadow-md"
      >
        <h2 className="text-lg font-semibold text-orange-900 mb-4">Recent Alerts</h2>
        <div className="space-y-3">
          {[
            { type: 'entered', zone: 'Home', time: 'Today at 3:45 PM', color: 'green' },
            { type: 'left', zone: 'Hospital', time: 'Today at 2:20 PM', color: 'yellow' },
            { type: 'entered', zone: 'Park', time: 'Today at 1:15 PM', color: 'green' }
          ].map((alert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className={`flex items-center space-x-3 p-3 bg-${alert.color}-50 rounded-lg`}
            >
              <AlertCircle className={`text-${alert.color}-500`} size={20} />
              <div className="flex-1">
                <p className={`text-${alert.color}-800 font-medium`}>
                  {alert.type === 'entered' ? 'Entered' : 'Left'} safe zone: {alert.zone}
                </p>
                <p className={`text-${alert.color}-600 text-sm`}>{alert.time}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default GPSTracking;