import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Plus, Settings, ZoomIn, ZoomOut, Locate } from 'lucide-react';
import { GeofenceZone } from '../types';

interface InteractiveMapProps {
  currentLocation: { lat: number; lng: number };
  geofenceZones: GeofenceZone[];
  onAddZone: (zone: Omit<GeofenceZone, 'id'>) => void;
  onUpdateZone: (zone: GeofenceZone) => void;
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({
  currentLocation,
  geofenceZones,
  onAddZone,
  onUpdateZone
}) => {
  const [zoom, setZoom] = useState(15);
  const [selectedZone, setSelectedZone] = useState<GeofenceZone | null>(null);
  const [isAddingZone, setIsAddingZone] = useState(false);
  const [newZoneRadius, setNewZoneRadius] = useState(100);

  const handleZoomIn = () => setZoom(Math.min(zoom + 1, 20));
  const handleZoomOut = () => setZoom(Math.max(zoom - 1, 10));

  const getZoneOpacity = (zone: GeofenceZone) => {
    return zone.active ? 0.3 : 0.1;
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      {/* Map Header */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-400 p-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin size={20} />
            <span className="font-semibold">Live Location Tracking</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm">Live</span>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative h-96 bg-gradient-to-br from-green-100 via-blue-100 to-green-200">
        {/* Map Controls */}
        <div className="absolute top-4 right-4 z-10 flex flex-col space-y-2">
          <button
            onClick={handleZoomIn}
            className="bg-white p-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
          >
            <ZoomIn className="text-orange-600" size={16} />
          </button>
          <button
            onClick={handleZoomOut}
            className="bg-white p-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
          >
            <ZoomOut className="text-orange-600" size={16} />
          </button>
          <button className="bg-white p-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200">
            <Locate className="text-orange-600" size={16} />
          </button>
        </div>

        {/* Add Zone Button */}
        <div className="absolute top-4 left-4 z-10">
          <button
            onClick={() => setIsAddingZone(!isAddingZone)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg shadow-md transition-all duration-200 ${
              isAddingZone 
                ? 'bg-red-500 text-white' 
                : 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white hover:shadow-lg'
            }`}
          >
            <Plus size={16} />
            <span className="text-sm font-medium">
              {isAddingZone ? 'Cancel' : 'Add Zone'}
            </span>
          </button>
        </div>

        {/* Current Location Marker */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
        >
          <div className="relative">
            <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg"></div>
            <motion.div
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 w-4 h-4 bg-blue-400 rounded-full opacity-50"
            ></motion.div>
          </div>
        </motion.div>

        {/* Geofence Zones */}
        {geofenceZones.map((zone, index) => (
          <motion.div
            key={zone.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="absolute"
            style={{
              top: `${30 + index * 15}%`,
              left: `${25 + index * 20}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            {/* Zone Circle */}
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="relative cursor-pointer"
              onClick={() => setSelectedZone(zone)}
            >
              <div
                className="rounded-full border-2 border-dashed"
                style={{
                  width: `${Math.max(60, zone.radius / 2)}px`,
                  height: `${Math.max(60, zone.radius / 2)}px`,
                  borderColor: zone.color,
                  backgroundColor: zone.color,
                  opacity: getZoneOpacity(zone)
                }}
              ></div>
              
              {/* Zone Center Marker */}
              <div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-white"
                style={{ backgroundColor: zone.color }}
              ></div>
              
              {/* Zone Label */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded-lg shadow-md">
                <span className="text-xs font-medium text-orange-900">{zone.name}</span>
              </div>
            </motion.div>
          </motion.div>
        ))}

        {/* Adding Zone Mode */}
        <AnimatePresence>
          {isAddingZone && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center z-30"
            >
              <div className="bg-white p-6 rounded-2xl shadow-xl max-w-sm w-full mx-4">
                <h3 className="text-lg font-bold text-orange-900 mb-4">Add New Safe Zone</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-orange-700 mb-2">Zone Name</label>
                    <input
                      type="text"
                      placeholder="e.g., Grocery Store"
                      className="w-full px-3 py-2 border border-yellow-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-orange-700 mb-2">
                      Radius: {newZoneRadius}m
                    </label>
                    <input
                      type="range"
                      min="25"
                      max="500"
                      value={newZoneRadius}
                      onChange={(e) => setNewZoneRadius(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => setIsAddingZone(false)}
                      className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      Cancel
                    </button>
                    <button className="flex-1 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-lg hover:shadow-lg transition-all duration-200">
                      Add Zone
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Zone Details Modal */}
        <AnimatePresence>
          {selectedZone && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center z-30"
              onClick={() => setSelectedZone(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-white p-6 rounded-2xl shadow-xl max-w-sm w-full mx-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-orange-900">{selectedZone.name}</h3>
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: selectedZone.color }}
                  ></div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-orange-600">Radius:</span>
                    <span className="font-medium text-orange-900">{selectedZone.radius}m</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-orange-600">Status:</span>
                    <span className={`font-medium ${selectedZone.active ? 'text-green-600' : 'text-gray-600'}`}>
                      {selectedZone.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-orange-600">Coordinates:</span>
                    <span className="font-medium text-orange-900 text-sm">
                      {selectedZone.latitude.toFixed(4)}, {selectedZone.longitude.toFixed(4)}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-3 mt-6">
                  <button
                    onClick={() => setSelectedZone(null)}
                    className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Close
                  </button>
                  <button className="flex-1 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2">
                    <Settings size={16} />
                    <span>Edit</span>
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Map Footer */}
      <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-orange-700">Current Location</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full opacity-30 border border-green-500 border-dashed"></div>
              <span className="text-orange-700">Safe Zones</span>
            </div>
          </div>
          <div className="text-orange-600">
            Zoom: {zoom}x
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;