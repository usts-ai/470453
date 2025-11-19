import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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

interface MapViewProps {
  parcours: Parcours[];
}

const MapView: React.FC<MapViewProps> = ({ parcours }) => {
  const [selectedParcours, setSelectedParcours] = useState<number | null>(null);

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative h-[500px] md:h-[600px] rounded-2xl overflow-hidden bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 shadow-2xl"
      >
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1558980664-1db506751c6c?w=1200&q=80)',
            filter: 'brightness(0.4)'
          }}
        />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white z-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring' }}
              className="mb-4"
            >
              <svg className="w-20 h-20 mx-auto text-orange-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </motion.div>
            <motion.h3
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-2xl font-bold mb-2"
            >
              Carte Interactive
            </motion.h3>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-slate-300"
            >
              Visualisez tous les parcours disponibles sur la carte
            </motion.p>
          </div>
        </div>

        {parcours.map((p, index) => {
          const positions = [
            { top: '20%', left: '30%' },
            { top: '40%', left: '60%' },
            { top: '60%', left: '25%' },
            { top: '70%', left: '70%' }
          ];
          const pos = positions[index % positions.length];

          return (
            <motion.div
              key={p.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6 + index * 0.1, type: 'spring' }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="absolute cursor-pointer z-20"
              style={{ top: pos.top, left: pos.left }}
              onClick={() => setSelectedParcours(selectedParcours === p.id ? null : p.id)}
            >
              <div className="relative">
                <div className="w-6 h-6 bg-orange-500 rounded-full border-2 border-white shadow-lg animate-pulse" />
                <div className="absolute -top-1 -left-1 w-8 h-8 bg-orange-500/30 rounded-full animate-ping" />
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <AnimatePresence>
        {selectedParcours && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mt-6 p-6 rounded-2xl bg-slate-800/80 backdrop-blur-sm border border-slate-700/50"
          >
            {parcours
              .filter(p => p.id === selectedParcours)
              .map(p => (
                <div key={p.id} className="flex flex-col md:flex-row gap-4">
                  <img
                    src={p.image}
                    alt={p.nom}
                    className="w-full md:w-48 h-32 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <h4 className="text-white font-bold text-xl mb-2">{p.nom}</h4>
                    <p className="text-slate-300 text-sm mb-3">{p.description}</p>
                    <div className="flex items-center gap-4 text-slate-400 text-sm mb-4">
                      <span>{p.distance}</span>
                      <span>•</span>
                      <span>{p.duree}</span>
                      <span>•</span>
                      <span className="text-orange-400 font-semibold">{p.prix.toFixed(2)}€</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-2 rounded-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold text-sm"
                    >
                      Voir les détails
                    </motion.button>
                  </div>
                </div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 p-4 rounded-xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50"
      >
        <p className="text-slate-400 text-sm text-center">
          💡 Cliquez sur les marqueurs pour voir les détails des parcours
        </p>
      </motion.div>
    </div>
  );
};

export default MapView;
