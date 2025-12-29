import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Transaction {
  id: string;
  type: string;
  category: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending';
  anonymousId: string;
}

const TransactionList: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('all');

  const transactions: Transaction[] = [
    {
      id: 'TXN-001',
      type: 'Achat',
      category: 'Alimentaire',
      amount: 45.99,
      date: '2024-01-15',
      status: 'completed',
      anonymousId: 'USR-***-A7F',
    },
    {
      id: 'TXN-002',
      type: 'Achat',
      category: 'Électronique',
      amount: 129.50,
      date: '2024-01-14',
      status: 'completed',
      anonymousId: 'USR-***-B3K',
    },
    {
      id: 'TXN-003',
      type: 'Achat',
      category: 'Vêtements',
      amount: 78.00,
      date: '2024-01-14',
      status: 'pending',
      anonymousId: 'USR-***-C9M',
    },
    {
      id: 'TXN-004',
      type: 'Achat',
      category: 'Alimentaire',
      amount: 32.45,
      date: '2024-01-13',
      status: 'completed',
      anonymousId: 'USR-***-D2P',
    },
    {
      id: 'TXN-005',
      type: 'Achat',
      category: 'Maison & Jardin',
      amount: 156.80,
      date: '2024-01-12',
      status: 'completed',
      anonymousId: 'USR-***-E5R',
    },
    {
      id: 'TXN-006',
      type: 'Achat',
      category: 'Loisirs',
      amount: 24.99,
      date: '2024-01-11',
      status: 'completed',
      anonymousId: 'USR-***-F8T',
    },
  ];

  const filteredTransactions = filter === 'all' 
    ? transactions 
    : transactions.filter(t => t.status === filter);

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Alimentaire': 'from-green-500 to-emerald-500',
      'Électronique': 'from-blue-500 to-cyan-500',
      'Vêtements': 'from-purple-500 to-pink-500',
      'Maison & Jardin': 'from-orange-500 to-yellow-500',
      'Loisirs': 'from-indigo-500 to-purple-500',
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: string } = {
      'Alimentaire': '🛒',
      'Électronique': '💻',
      'Vêtements': '👕',
      'Maison & Jardin': '🏠',
      'Loisirs': '🎮',
    };
    return icons[category] || '📦';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 border border-gray-100"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Transactions Récentes
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Liste anonymisée des dernières transactions
          </p>
        </div>

        <div className="flex space-x-2 mt-4 sm:mt-0">
          {(['all', 'completed', 'pending'] as const).map((filterOption) => (
            <motion.button
              key={filterOption}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(filterOption)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                filter === filterOption
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filterOption === 'all' ? 'Toutes' : filterOption === 'completed' ? 'Terminées' : 'En attente'}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="wait">
          {filteredTransactions.map((transaction, index) => (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.01, x: 5 }}
              className="p-4 sm:p-5 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all bg-gradient-to-r from-white to-gray-50"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-4 flex-1 min-w-0">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br ${getCategoryColor(transaction.category)} flex items-center justify-center text-2xl flex-shrink-0`}
                  >
                    {getCategoryIcon(transaction.category)}
                  </motion.div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
                        {transaction.category}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        transaction.status === 'completed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}>
                        {transaction.status === 'completed' ? 'Terminée' : 'En attente'}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-600">
                      <span>{transaction.id}</span>
                      <span>•</span>
                      <span>{transaction.anonymousId}</span>
                      <span>•</span>
                      <span>{new Date(transaction.date).toLocaleDateString('fr-FR')}</span>
                    </div>
                  </div>
                </div>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.05 + 0.2, type: 'spring' }}
                  className="text-right"
                >
                  <p className="text-2xl sm:text-3xl font-bold text-gray-900">
                    {transaction.amount.toFixed(2)} €
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Montant anonymisé</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredTransactions.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-gray-500 text-lg">Aucune transaction trouvée</p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default TransactionList;
