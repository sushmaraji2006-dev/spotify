import { motion } from 'framer-motion';
import { FiPlay } from 'react-icons/fi';

const AlbumCard = ({ song, onPlay }) => {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      className="glass-panel p-4 cursor-pointer group relative overflow-hidden transition-all duration-300 hover:neon-glow-pink hover:border-neon-pink"
      onClick={() => onPlay(song)}
    >
      <div className="relative aspect-square rounded-lg overflow-hidden mb-4">
        <img 
          src={song.image} 
          alt={song.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 blur-[1px] group-hover:blur-none"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="w-12 h-12 rounded-full bg-neon-pink flex items-center justify-center neon-glow-pink shadow-lg"
          >
            <FiPlay className="text-white text-xl ml-1" />
          </motion.div>
        </div>
      </div>
      
      <div className="space-y-1">
        <h3 className="font-bold text-white truncate text-lg group-hover:neon-text-blue transition-colors">
          {song.title}
        </h3>
        <p className="text-sm text-gray-400 truncate group-hover:text-gray-300">
          {song.artist}
        </p>
      </div>
    </motion.div>
  );
};

export default AlbumCard;
