import React from 'react';
import { motion } from 'framer-motion';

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

interface ParcoursCardProps {
  parcours: Parcours;
  index: number;
}

const ParcoursCard: React.FC<ParcoursCardProps> = ({ parcours, index }) => {
  const difficulteColors = {
    Facile: 'bg-green-500',
    Moyen: 'bg-yellow-500',
    Difficile: 'bg-red-500'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="relative overflow-hidden rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 shadow-xl group cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={parcours.image}
          alt={parcours.nom}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        {!parcours.disponible && (
          <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-slate-300">
            Bientôt disponible
          </div>
        )}

        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white font-bold text-xl mb-1">{parcours.nom}</h3>
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 rounded-full text-xs font-semibold text-white ${difficulteColors[parcours.difficulte]}`}>
              {parcours.difficulte}
            </span>
          </div>
        </div>
      </div>

      <div className="p-5">
        <p className="text-slate-300 text-sm mb-4 line-clamp-2">{parcours.description}</p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4 text-slate-400 text-sm">
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{parcours.distance}</span>
            </div>
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{parcours.duree}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-white">{parcours.prix.toFixed(2)}€</span>
            <span className="text-slate-400 text-sm">/parcours</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={!parcours.disponible}
            className={`px-6 py-2 rounded-full font-semibold text-sm transition-all ${
              parcours.disponible
                ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/50 hover:shadow-xl'
                : 'bg-slate-700 text-slate-500 cursor-not-allowed'
            }`}
          >
            {parcours.disponible ? 'Voir le parcours' : 'Indisponible'}
          </motion.button>
        </div>
      </div>

      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-orange-500/0 to-red-600/0 group-hover:from-orange-500/10 group-hover:to-red-600/10 transition-all duration-300 pointer-events-none"
        initial={false}
      />
    </motion.div>
  );
};

export default ParcoursCard;
