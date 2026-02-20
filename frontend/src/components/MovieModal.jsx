import { useEffect, useState } from 'react';
import axios from 'axios';
import { X, Play, Clock, Star, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MovieModal = ({ movie, onClose }) => {
    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const { data } = await axios.get(`https://www.omdbapi.com/?apikey=c1f9d574&i=${movie.imdbID}`);
                setDetails(data);
            } catch (error) {
                console.error("Failed to fetch details", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [movie]);

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
            <div className="relative w-full max-w-4xl bg-[#181818] rounded-md shadow-2xl overflow-hidden text-white" onClick={(e) => e.stopPropagation()}>
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-[#181818] rounded-full hover:bg-[#333] transition"
                >
                    <X className="w-6 h-6" />
                </button>

                {loading ? (
                    <div className="h-96 flex items-center justify-center">Loading...</div>
                ) : (
                    <div className="flex flex-col md:flex-row">
                        <div className="w-full md:w-1/3">
                            <img
                                src={details?.Poster !== 'N/A' ? details?.Poster : 'https://via.placeholder.com/300x450'}
                                alt={details?.Title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="w-full md:w-2/3 p-8">
                            <h2 className="text-4xl font-bold mb-2">{details?.Title}</h2>
                            <div className="flex items-center space-x-4 text-sm text-gray-400 mb-6">
                                <span className="text-green-500 font-bold">{details?.imdbRating} IMDB</span>
                                <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {details?.Runtime}</span>
                                <span className="flex items-center"><Calendar className="w-4 h-4 mr-1" /> {details?.Year}</span>
                                <span className="border border-gray-600 px-2 py-[1px] text-xs uppercase">{details?.Rated}</span>
                            </div>

                            <div className="flex space-x-4 mb-8">
                                <button className="flex items-center px-6 py-2 bg-white text-black font-bold rounded hover:bg-gray-200 transition">
                                    <Play className="w-5 h-5 mr-2 fill-black" /> Play
                                </button>
                                {/* Additional buttons could go here */}
                            </div>

                            <p className="text-gray-300 text-lg mb-6 leading-relaxed">{details?.Plot}</p>

                            <div className="space-y-2 text-sm text-gray-400">
                                <p><span className="text-gray-600">Genres:</span> {details?.Genre}</p>
                                <p><span className="text-gray-600">Director:</span> {details?.Director}</p>
                                <p><span className="text-gray-600">Cast:</span> {details?.Actors}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MovieModal;
