import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  MapPin, 
  MessageSquare, 
  Clock, 
  AlertTriangle, 
  Activity,
  Mic,
  User
} from 'lucide-react';

const Navigation: React.FC = () => {
  const location = useLocation();
  
  const navItems = [
    { icon: Home, path: '/', label: 'Home' },
    { icon: User, path: '/profile', label: 'Profile' },
    { icon: MapPin, path: '/gps', label: 'GPS' },
    { icon: MessageSquare, path: '/messaging', label: 'Chat' },
    { icon: Clock, path: '/reminders', label: 'Reminders' },
    { icon: AlertTriangle, path: '/emergency', label: 'Emergency' },
    { icon: Activity, path: '/monitoring', label: 'Monitor' },
    { icon: Mic, path: '/voice', label: 'Voice' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-yellow-400 to-orange-400 shadow-lg z-40">
      <div className="flex justify-around items-center py-2 px-1 max-w-7xl mx-auto overflow-x-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center py-2 px-2 rounded-lg transition-all duration-200 min-w-0 ${
                isActive 
                  ? 'bg-white bg-opacity-30 text-orange-900 scale-110' 
                  : 'text-orange-800 hover:bg-white hover:bg-opacity-20'
              }`}
            >
              <Icon 
                size={item.path === '/messaging' ? 26 : 22} 
                className={`mb-1 ${item.path === '/messaging' ? 'stroke-2' : ''}`} 
              />
              <span className="text-xs font-medium truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;