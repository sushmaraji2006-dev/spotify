import { FiSearch, FiBell, FiUser } from 'react-icons/fi';

const Navbar = () => {
  return (
    <header className="flex items-center justify-between py-4 px-8 sticky top-0 z-20 backdrop-blur-md bg-dark-bg/60 border-b border-glass-border">
      <div className="flex-1 max-w-md relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <FiSearch className="text-gray-400" />
        </div>
        <input 
          type="text" 
          placeholder="Search for artists, songs, or podcasts" 
          className="w-full bg-glass border border-glass-border rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
        />
      </div>

      <div className="flex items-center gap-6 ml-4">
        <button className="relative text-gray-400 hover:text-white transition-colors">
          <FiBell className="text-xl" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-neon-pink rounded-full shadow-[0_0_8px_#ff00ff]"></span>
        </button>
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="w-9 h-9 rounded-full bg-glass flex items-center justify-center border border-glass-border group-hover:border-neon-blue transition-colors">
            <FiUser className="text-gray-300" />
          </div>
          <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors hidden sm:block">User</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
