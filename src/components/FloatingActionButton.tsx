import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Plus, Clock, MessageSquare, X } from 'lucide-react';

interface FloatingActionButtonProps {
  onEmergency: () => void;
  onQuickReminder: () => void;
  onQuickMessage: () => void;
}

const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  onEmergency,
  onQuickReminder,
  onQuickMessage
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const actions = [
    {
      icon: AlertTriangle,
      label: 'Emergency',
      color: 'from-red-400 to-red-500',
      onClick: () => {
        onEmergency();
        setIsOpen(false);
      }
    },
    {
      icon: Clock,
      label: 'Quick Reminder',
      color: 'from-blue-400 to-blue-500',
      onClick: () => {
        onQuickReminder();
        setIsOpen(false);
      }
    },
    {
      icon: MessageSquare,
      label: 'Quick Message',
      color: 'from-green-400 to-green-500',
      onClick: () => {
        onQuickMessage();
        setIsOpen(false);
      }
    }
  ];

  return (
    <div className="fixed bottom-24 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bottom-16 right-0 space-y-3"
          >
            {actions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={action.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={action.onClick}
                  className={`flex items-center space-x-3 bg-gradient-to-r ${action.color} text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 group`}
                >
                  <Icon size={20} />
                  <span className="text-sm font-medium whitespace-nowrap">{action.label}</span>
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleMenu}
        className={`w-14 h-14 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center ${
          isOpen ? 'rotate-45' : ''
        }`}
      >
        {isOpen ? <X size={24} /> : <Plus size={24} />}
      </motion.button>
    </div>
  );
};

export default FloatingActionButton;