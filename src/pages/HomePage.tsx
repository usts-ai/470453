import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ParcoursCard from '../components/ParcoursCard';
import MapView from '../components/MapView';

interface Parcours {
  id: number;
  nom: string;
  description: string;
  distance: string;
  duree: string;
  difficulte: 'Facile' | 'Moyen' | 'Difficile';
  prix: number;
  image: string;
  disponible: boolean;
}

const parcoursMock: Parcours[] = [
  {
    id: 1,
    nom: 'Trail des Alpes',
    description: 'Parcours époustouflant à travers les cols alpins avec vues panoramiques',
    distance: '245 km',
    duree: '6h30',
    difficulte: 'Difficile',
    prix: 12.99,
    image: 'https://images.unsplash.com/photo-1558980664-1db506751c6c?w=800&q=80',
    disponible: true
  },
  {
    id: 2,
    nom: 'Forêt de Brocéliande',
    description: 'Aventure mystique dans les sentiers forestiers bretons',
    distance: '180 km',
    duree: '4h15',
    difficulte: 'Moyen',
    prix: 9.99,
    image: 'https://images.unsplash.com/photo-1558980663-3685c1d673c2?w=800&q=80',
    disponible: true
  },
  {
    id: 3,
    nom: 'Côte Atlantique',
    description: 'Route côtière avec passages sur plages et falaises',
    distance: '320 km',
    duree: '8h00',
    difficulte: 'Moyen',
    prix: 14.99,
    image: 'https://images.unsplash.com/photo-1558980664-769d59546b3d?w=800&q=80',
    disponible: true
  },
  {
    id: 4,
    nom: 'Massif Central',
    description: 'Défi technique à travers les volcans d\'Auvergne',
    distance: '280 km',
    duree: '7h00',
    difficulte: 'Difficile',
    prix: 13.99,
    image: 'https://images.unsplash.com/photo-1558980664-1db506751c6c?w=800&q=80',
    disponible: false
  }
];

const HomePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'parcours' | 'carte'>('parcours');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredParcours = parcoursMock.filter(parcours =>
    parcours.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
    parcours.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="pt-20 pb-24"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-orange-400 via-red-500 to-orange-600 bg-clip-text text-transparent">
                CAP TRAIL
              </span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl">
              Découvrez les meilleurs parcours trail pour motards
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                placeholder="Rechercher un parcours..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-12 rounded-full bg-slate-800/50 backdrop-blur-sm border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
              <svg
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center gap-4 mb-8"
          >
            <button
              onClick={() => setActiveTab('parcours')}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === 'parcours'
                  ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/50'
                  : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50'
              }`}
            >
              Parcours
            </button>
            <button
              onClick={() => setActiveTab('carte')}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === 'carte'
                  ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/50'
                  : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50'
              }`}
            >
              Carte
            </button>
          </motion.div>

          <AnimatePresence mode="wait">
            {activeTab === 'parcours' ? (
              <motion.div
                key="parcours"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6"
              >
                {filteredParcours.map((parcours, index) => (
                  <ParcoursCard key={parcours.id} parcours={parcours} index={index} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="carte"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="mb-8"
              >
                <MapView parcours={parcoursMock} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <Footer />
    </div>
  );
};

export default HomePage;
