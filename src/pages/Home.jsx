import { motion } from 'framer-motion';
import { FiPlay } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import AlbumCard from '../components/AlbumCard';
import { songs } from '../data/songs';

const Home = ({ onPlay }) => {
  const featuredAlbum = songs[0]; // Let's just feature the first song

  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto custom-scrollbar pb-32">
      <Navbar />
      
      <main className="p-8">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative w-full h-[300px] rounded-3xl overflow-hidden mb-12 glass-panel border-none group"
        >
          {/* Background Blurred Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center blur-md scale-110 opacity-40 mix-blend-screen"
            style={{ backgroundImage: `url(${featuredAlbum.image})` }}
          ></div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-dark-bg/90 to-transparent"></div>

          <div className="relative h-full flex items-end p-8 sm:p-12">
            <div className="flex flex-col sm:flex-row items-end sm:items-center gap-8 z-10 w-full">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                src={featuredAlbum.image} 
                alt="Featured" 
                className="w-40 h-40 rounded-xl shadow-[0_0_30px_rgba(0,243,255,0.3)] object-cover"
              />
              <div className="flex-1">
                <span className="text-xs font-bold uppercase tracking-widest text-neon-pink mb-2 block">Featured Release</span>
                <h2 className="text-4xl sm:text-6xl font-black text-white mb-2 neon-text-blue tracking-tight">
                  {featuredAlbum.title}
                </h2>
                <p className="text-xl text-gray-300 font-light mb-6">{featuredAlbum.artist}</p>
                <div className="flex gap-4">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onPlay(featuredAlbum)}
                    className="flex items-center gap-2 bg-gradient-to-r from-neon-blue to-neon-pink px-8 py-3 rounded-full text-white font-bold shadow-[0_0_20px_rgba(255,0,255,0.4)]"
                  >
                    <FiPlay className="text-lg fill-current" /> Play Now
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 rounded-full border border-glass-border bg-glass text-white font-medium hover:bg-white/10 transition-colors"
                  >
                    Save to Library
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Trending Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-white relative inline-block">
              Trending Now
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-gradient-to-r from-neon-blue to-transparent rounded-full"></span>
            </h3>
            <button className="text-sm font-medium text-gray-400 hover:text-white transition-colors uppercase tracking-wider">Show All</button>
          </div>
          
          <motion.div 
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.1 }
              }
            }}
          >
            {songs.map((song) => (
              <motion.div
                key={song.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
              >
                <AlbumCard song={song} onPlay={onPlay} />
              </motion.div>
            ))}
          </motion.div>
        </div>
        
      </main>
    </div>
  );
};

export default Home;
