import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import { useDebounce } from '../hooks/useDebounce'; // We'll implement this hook
import { Loader } from 'lucide-react';

// Simple debounce hook implementation inline if proper file structure permits, 
// but creating a separate file is cleaner. I'll include it in the same file for simplicity 
// unless I create hooks folder (which I should). using standard timeout.

const Dashboard = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('Marvel');
    const [selectedMovie, setSelectedMovie] = useState(null);

    const debouncedSearchQuery = useDebounce(searchQuery, 500);

    useEffect(() => {
        fetchMovies(debouncedSearchQuery);
    }, [debouncedSearchQuery]);

    const fetchMovies = async (query) => {
        if (!query) return;
        setLoading(true);
        setError(null);
        try {
            const { data } = await axios.get(`https://www.omdbapi.com/?apikey=c1f9d574&s=${query}&type=movie`);
            if (data.Response === 'True') {
                setMovies(data.Search);
            } else {
                setMovies([]);
                setError(data.Error);
            }
        } catch (err) {
            setError("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#141414] text-white">
            <Navbar onSearch={setSearchQuery} />

            <div className="pt-24 px-4 md:px-16 pb-10">
                <h2 className="text-2xl font-bold mb-6">
                    {searchQuery ? `Results for "${searchQuery}"` : "Trending Now"}
                </h2>

                {loading ? (
                    <div className="flex justify-center mt-20">
                        <Loader className="w-10 h-10 animate-spin text-netflix-red" />
                    </div>
                ) : error ? (
                    <div className="text-center mt-20 text-gray-400">
                        <p>{error}</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {movies.map((movie) => (
                            <MovieCard key={movie.imdbID} movie={movie} onClick={setSelectedMovie} />
                        ))}
                    </div>
                )}
            </div>

            {selectedMovie && (
                <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
            )}
        </div>
    );
};

export default Dashboard;
