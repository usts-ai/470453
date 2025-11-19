import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Facebook', icon: 'M', color: 'hover:text-blue-500' },
    { name: 'Instagram', icon: 'I', color: 'hover:text-pink-500' },
    { name: 'Twitter', icon: 'T', color: 'hover:text-blue-400' },
    { name: 'YouTube', icon: 'Y', color: 'hover:text-red-500' }
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-slate-900/80 backdrop-blur-md border-t border-slate-800/50 mt-16"
    >
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-white font-bold text-lg mb-4">CAP TRAIL</h3>
            <p className="text-slate-400 text-sm">
              L'application de référence pour les motards trail. Découvrez des parcours exceptionnels et vivez l'aventure.
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-white font-semibold mb-4">Liens utiles</h4>
            <ul className="space-y-2">
              {['À propos', 'FAQ', 'Contact', 'Support'].map((link, index) => (
                <motion.li
                  key={link}
                  initial={{ x: -10, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  whileHover={{ x: 5 }}
                >
                  <button className="text-slate-400 hover:text-orange-400 transition-colors text-sm">
                    {link}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-white font-semibold mb-4">Suivez-nous</h4>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.button
                  key={social.name}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white font-bold ${social.color} transition-colors`}
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="border-t border-slate-800 pt-6 text-center"
        >
          <p className="text-slate-400 text-sm">
            © 2024 CAP TRAIL. Tous droits réservés. |{' '}
            <button className="hover:text-orange-400 transition-colors">Mentions légales</button>
            {' '}|{' '}
            <button className="hover:text-orange-400 transition-colors">Politique de confidentialité</button>
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
