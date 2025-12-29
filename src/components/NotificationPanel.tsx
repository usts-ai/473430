import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Notification {
  id: number;
  message: string;
  time: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface NotificationPanelProps {
  notifications: Notification[];
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ notifications }) => {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'from-green-500 to-emerald-500';
      case 'info':
        return 'from-blue-500 to-cyan-500';
      case 'warning':
        return 'from-orange-500 to-yellow-500';
      case 'error':
        return 'from-red-500 to-pink-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'success':
        return '✓';
      case 'info':
        return 'ℹ';
      case 'warning':
        return '⚠';
      case 'error':
        return '✕';
      default:
        return '•';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Notifications</h2>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600"
          aria-label="Actualiser"
        >
          <span className="text-sm">↻</span>
        </motion.button>
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {notifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, x: 5 }}
              className={`p-4 rounded-xl bg-gradient-to-r ${getTypeColor(notification.type)} bg-opacity-10 border-l-4 border-${notification.type === 'success' ? 'green' : notification.type === 'info' ? 'blue' : notification.type === 'warning' ? 'orange' : 'red'}-500`}
            >
              <div className="flex items-start space-x-3">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
                  className={`w-8 h-8 rounded-full bg-gradient-to-br ${getTypeColor(notification.type)} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                >
                  {getTypeIcon(notification.type)}
                </motion.div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900 font-medium text-sm sm:text-base mb-1">
                    {notification.message}
                  </p>
                  <p className="text-gray-500 text-xs">
                    {notification.time}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:shadow-lg transition-shadow"
      >
        Voir toutes les notifications
      </motion.button>
    </motion.div>
  );
};

export default NotificationPanel;
