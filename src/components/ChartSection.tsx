import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ChartSection: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('7j');
  
  const periods = ['7j', '30j', '90j', '1an'];
  
  // Mock data for chart
  const chartData = [
    { day: 'Lun', value: 65, transactions: 142 },
    { day: 'Mar', value: 78, transactions: 168 },
    { day: 'Mer', value: 52, transactions: 134 },
    { day: 'Jeu', value: 89, transactions: 201 },
    { day: 'Ven', value: 95, transactions: 223 },
    { day: 'Sam', value: 72, transactions: 178 },
    { day: 'Dim', value: 58, transactions: 145 },
  ];

  const maxValue = Math.max(...chartData.map(d => d.value));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 border border-gray-100"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Activité des Transactions
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Suivi anonyme sur la période sélectionnée
          </p>
        </div>
        
        <div className="flex space-x-2 mt-4 sm:mt-0">
          {periods.map((period) => (
            <motion.button
              key={period}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedPeriod === period
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {period}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="relative h-64 sm:h-80 mb-6">
        <div className="absolute inset-0 flex items-end justify-between space-x-2">
          {chartData.map((data, index) => (
            <motion.div
              key={data.day}
              initial={{ height: 0 }}
              animate={{ height: `${(data.value / maxValue) * 100}%` }}
              transition={{ delay: index * 0.1, duration: 0.5, type: 'spring' }}
              whileHover={{ scale: 1.05 }}
              className="flex-1 flex flex-col items-center group"
            >
              <motion.div
                className="w-full bg-gradient-to-t from-blue-600 to-purple-600 rounded-t-lg relative cursor-pointer"
                whileHover={{ opacity: 0.8 }}
              >
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  {data.transactions} transactions
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Labels */}
      <div className="flex justify-between items-center text-sm text-gray-600">
        {chartData.map((data) => (
          <span key={data.day} className="font-medium">
            {data.day}
          </span>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
        <div>
          <p className="text-gray-600 text-sm mb-1">Moyenne quotidienne</p>
          <p className="text-2xl font-bold text-gray-900">73</p>
        </div>
        <div>
          <p className="text-gray-600 text-sm mb-1">Pic d'activité</p>
          <p className="text-2xl font-bold text-gray-900">95</p>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <p className="text-gray-600 text-sm mb-1">Total période</p>
          <p className="text-2xl font-bold text-gray-900">1,191</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ChartSection;
