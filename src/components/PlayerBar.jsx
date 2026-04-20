import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiPause, FiSkipBack, FiSkipForward, FiVolume2, FiMaximize2, FiHeart } from 'react-icons/fi';

const PlayerBar = ({ currentSong }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // Fake progress effect
  useEffect(() => {
    let interval;
    if (isPlaying && currentSong) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= currentSong.duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentSong]);

  // Reset play state when song changes
  useEffect(() => {
    if (currentSong) {
      setIsPlaying(true);
      setProgress(0);
    }
  }, [currentSong]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const progressPercentage = currentSong ? (progress / currentSong.duration) * 100 : 0;

  if (!currentSong) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-[90px] glass-panel rounded-none border-x-0 border-b-0 bg-opacity-40 backdrop-blur-3xl z-50 px-6 max-w-full">
      <div className="flex items-center justify-between h-full max-w-[1400px] mx-auto">
        
        {/* Song Info */}
        <div className="flex items-center gap-4 w-1/4 min-w-[200px]">
          <div className="relative w-14 h-14 rounded-md overflow-hidden flex-shrink-0 neon-glow-blue border border-glass-border">
            <img src={currentSong.image} alt={currentSong.title} className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="font-bold text-white text-sm truncate hover:underline cursor-pointer neon-text-blue">
              {currentSong.title}
            </span>
            <span className="text-xs text-gray-400 truncate hover:underline cursor-pointer">
              {currentSong.artist}
            </span>
          </div>
          <FiHeart className="text-gray-400 hover:text-neon-pink cursor-pointer ml-4 transition-colors" />
        </div>

        {/* Controls center */}
        <div className="flex flex-col items-center flex-1 max-w-2xl px-4">
          <div className="flex items-center gap-6 mb-2">
            <button className="text-gray-400 hover:text-white transition-colors">
              <FiSkipBack className="text-xl" />
            </button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={togglePlay}
              className="w-10 h-10 rounded-full bg-white text-dark-bg flex items-center justify-center neon-glow-blue hover:shadow-[0_0_20px_rgba(0,243,255,0.8)] transition-shadow"
            >
              {isPlaying ? <FiPause className="text-xl" /> : <FiPlay className="text-xl ml-1" />}
            </motion.button>
            <button className="text-gray-400 hover:text-white transition-colors">
              <FiSkipForward className="text-xl" />
            </button>
          </div>
          
          <div className="flex items-center w-full gap-3 text-xs text-gray-400 font-mono">
            <span>{formatTime(progress)}</span>
            <div className="flex-1 h-1 bg-gray-700 rounded-full overflow-hidden cursor-pointer">
              <div 
                className="h-full bg-gradient-to-r from-neon-blue to-neon-pink relative rounded-full transition-all duration-1000 ease-linear"
                style={{ width: `${progressPercentage}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]"></div>
              </div>
            </div>
            <span>{formatTime(currentSong.duration)}</span>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center justify-end gap-4 w-1/4 min-w-[150px] text-gray-400">
          <FiVolume2 className="text-xl hover:text-white cursor-pointer transition-colors" />
          <div className="w-24 h-1 bg-gray-700 rounded-full cursor-pointer overflow-hidden">
             <div className="w-full h-full bg-neon-pink rounded-full"></div>
          </div>
          <FiMaximize2 className="text-lg hover:text-white cursor-pointer ml-2 transition-colors" />
        </div>

      </div>
    </div>
  );
};

export default PlayerBar;
