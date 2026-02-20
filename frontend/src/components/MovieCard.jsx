import { motion } from 'framer-motion';

const MovieCard = ({ movie, onClick }) => {
    return (
        <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative cursor-pointer rounded-md overflow-hidden"
            onClick={() => onClick(movie)}
        >
            <img
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
                alt={movie.Title}
                className="w-full h-auto object-cover aspect-[2/3]"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h3 className="text-white font-bold text-lg">{movie.Title}</h3>
                <p className="text-gray-300 text-sm">{movie.Year}</p>
            </div>
        </motion.div>
    );
};

export default MovieCard;
