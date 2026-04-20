import { useState } from 'react';
import { FiHome, FiSearch, FiMusic, FiHeart } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const [activeTab, setActiveTab] = useState('Home');

  const navItems = [
    { name: 'Home', icon: FiHome },
    { name: 'Library', icon: FiMusic },
    { name: 'Playlists', icon: FiSearch },
    { name: 'Favorites', icon: FiHeart },
  ];

  return (
    <aside className="w-64 h-[calc(100vh-90px)] glass-panel hidden md:flex flex-col m-4 mr-0 p-6 z-10 sticky top-4">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-neon-blue to-neon-pink flex items-center justify-center neon-glow-blue">
          <FiMusic className="text-white text-xl" />
        </div>
        <h1 className="text-xl font-bold tracking-wider neon-text-blue">NOVA MUSIC</h1>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;

          return (
            <motion.button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.95 }}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-glass to-transparent border-l-2 border-neon-pink neon-text-pink text-white'
                  : 'text-gray-400 hover:text-white hover:bg-glass'
              }`}
            >
              <Icon className={isActive ? 'text-neon-pink' : ''} />
              <span className="font-medium">{item.name}</span>
            </motion.button>
          );
        })}
      </nav>

      <div className="mt-auto">
        <div className="p-4 rounded-xl glass-panel bg-opacity-20 border-t border-glass-border">
          <p className="text-xs text-gray-400 text-center">Upgrade to Premium for high quality audio</p>
          <button className="w-full mt-3 py-2 rounded-lg bg-gradient-to-r from-neon-blue to-neon-pink text-white font-bold text-sm shadow-[0_0_15px_rgba(255,0,255,0.4)] hover:shadow-[0_0_25px_rgba(0,243,255,0.5)] transition-all">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
