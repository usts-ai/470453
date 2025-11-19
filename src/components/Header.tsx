import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800/50 shadow-lg"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <span className="text-white font-bold text-xl">CAP TRAIL</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-6">
            <motion.a
              href="#parcours"
              whileHover={{ scale: 1.1 }}
              className="text-slate-300 hover:text-orange-400 transition-colors font-medium"
            >
              Parcours
            </motion.a>
            <motion.a
              href="#abonnements"
              whileHover={{ scale: 1.1 }}
              className="text-slate-300 hover:text-orange-400 transition-colors font-medium"
            >
              Abonnements
            </motion.a>
            <motion.a
              href="#profil"
              whileHover={{ scale: 1.1 }}
              className="text-slate-300 hover:text-orange-400 transition-colors font-medium"
            >
              Profil
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 rounded-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold shadow-lg shadow-orange-500/50 hover:shadow-xl transition-all"
            >
              Connexion
            </motion.button>
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </motion.button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-4 pb-4 space-y-3"
            >
              <motion.a
                href="#parcours"
                whileHover={{ x: 5 }}
                className="block text-slate-300 hover:text-orange-400 transition-colors font-medium"
              >
                Parcours
              </motion.a>
              <motion.a
                href="#abonnements"
                whileHover={{ x: 5 }}
                className="block text-slate-300 hover:text-orange-400 transition-colors font-medium"
              >
                Abonnements
              </motion.a>
              <motion.a
                href="#profil"
                whileHover={{ x: 5 }}
                className="block text-slate-300 hover:text-orange-400 transition-colors font-medium"
              >
                Profil
              </motion.a>
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="w-full px-6 py-2 rounded-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold"
              >
                Connexion
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;
