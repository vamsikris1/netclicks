import { useState, useEffect } from 'react';
import { Search, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onSearch }) => {
    const [query, setQuery] = useState('');
    const { logout, user } = useAuth();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch(query);
    };

    return (
        <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 ${isScrolled ? 'bg-[#141414]' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
            <div className="flex items-center justify-between px-4 md:px-16 py-4">
                <h1 className="text-netflix-red text-2xl md:text-3xl font-bold cursor-pointer">NETCLICKS</h1>

                <div className="flex items-center space-x-4">
                    <form onSubmit={handleSearch} className="relative hidden md:block">
                        <input
                            type="text"
                            placeholder="Titles, people, genres"
                            className="bg-black/80 border border-white/30 text-white px-4 py-1 pl-10 rounded-sm focus:outline-none focus:border-white w-64 transition-all"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                        <Search className="absolute left-2 top-1.5 w-5 h-5 text-gray-400" />
                    </form>

                    <div className="flex items-center space-x-4 text-white">
                        <span className="hidden md:block text-sm">Hello, {user?.name}</span>
                        <button onClick={logout} className="hover:text-gray-300 transition" title="Logout">
                            <LogOut className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
