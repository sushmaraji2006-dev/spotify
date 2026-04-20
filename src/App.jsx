import { useState } from 'react';
import Sidebar from './components/Sidebar';
import PlayerBar from './components/PlayerBar';
import Home from './pages/Home';

function App() {
  const [currentSong, setCurrentSong] = useState(null);

  const handlePlaySong = (song) => {
    setCurrentSong(song);
  };

  return (
    <div className="flex h-screen bg-dark-bg text-white overflow-hidden relative">
      {/* Background ambient light */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-neon-blue rounded-full mix-blend-screen filter blur-[150px] opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-pink rounded-full mix-blend-screen filter blur-[150px] opacity-20 pointer-events-none"></div>

      <Sidebar />
      <Home onPlay={handlePlaySong} />
      <PlayerBar currentSong={currentSong} />
    </div>
  );
}

export default App;
