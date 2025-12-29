import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import TransactionList from '../components/TransactionList';
import ChartSection from '../components/ChartSection';
import NotificationPanel from '../components/NotificationPanel';

const Dashboard: React.FC = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Nouvelle transaction enregistrée', time: 'Il y a 5 min', type: 'success' },
    { id: 2, message: 'Rappel : Suivi de votre consommation', time: 'Il y a 1h', type: 'info' },
    { id: 3, message: 'Objectif hebdomadaire atteint à 75%', time: 'Il y a 2h', type: 'warning' },
  ]);

  const stats = [
    {
      id: 1,
      title: 'Transactions totales',
      value: '1,247',
      change: '+12.5%',
      trend: 'up',
      icon: '📊',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      title: 'Utilisateurs actifs',
      value: '342',
      change: '+8.2%',
      trend: 'up',
      icon: '👥',
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 3,
      title: 'Taux d\'engagement',
      value: '87%',
      change: '+3.1%',
      trend: 'up',
      icon: '📈',
      color: 'from-green-500 to-emerald-500',
    },
    {
      id: 4,
      title: 'Anonymisation',
      value: '100%',
      change: 'Garanti',
      trend: 'stable',
      icon: '🔒',
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Tableau de Bord
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Suivi Responsable
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl">
            Visualisez vos données de suivi de manière anonyme et sécurisée. 
            Aucune information personnelle n'est collectée.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <StatCard {...stat} />
            </motion.div>
          ))}
        </div>

        {/* Charts and Transactions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <ChartSection />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <NotificationPanel notifications={notifications} />
          </motion.div>
        </div>

        {/* Transactions List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <TransactionList />
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
