import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Languages, Calendar, Play, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

const MovieCard = ({ movie }) => {
    const navigate = useNavigate();
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            whileHover={{ y: -8 }}
            className="movie-card cursor-pointer group h-full"
            onClick={() => navigate(`/cinema/${movie.id}`)}
        >
            {/* Poster Container */}
            <div className="relative aspect-[2/3] overflow-hidden rounded-xl shadow-xl shadow-black/50 group-hover:shadow-2xl group-hover:shadow-accent/20 transition-shadow duration-500 bg-gray-900">
                {/* Image */}
                <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 flex items-center space-x-1 px-3 py-1.5 bg-black/70 backdrop-blur-md rounded-lg text-accent text-xs font-bold border border-white/10 z-10">
                    <Star size={12} fill="currentColor" />
                    <span>{movie.rating}</span>
                </div>

                {/* Genre Tag */}
                <div className="absolute top-3 left-3 px-2 py-1 bg-accent/20 backdrop-blur-md rounded-lg text-accent text-[10px] font-bold uppercase tracking-wider border border-accent/30 z-10">
                    {movie.genre.split('/')[0]}
                </div>

                {/* Hover Overlay - Info & Action */}
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-4 z-20"
                    >
                        {/* Play Button */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="mb-3 w-full flex items-center justify-center gap-2 py-2.5 bg-accent hover:bg-white text-warm-black font-bold rounded-lg transition-colors"
                        >
                            <Play size={16} fill="currentColor" />
                            Book Now
                        </motion.button>

                        {/* Title */}
                        <h3 className="text-base font-serif font-bold text-cream mb-2 line-clamp-2">
                            {movie.title}
                        </h3>

                        {/* Meta Info */}
                        <div className="space-y-2 text-[11px]">
                            <div className="flex items-center gap-3 text-cream/70">
                                <span className="flex items-center gap-1">
                                    <Calendar size={12} /> {movie.year}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Languages size={12} /> {movie.language}
                                </span>
                            </div>
                            <p className="text-cream/60 line-clamp-2 text-xs">{movie.description}</p>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Card Footer */}
            <div className="movie-info mt-3 space-y-1.5">
                <h3 className="text-sm font-serif font-bold text-cream line-clamp-2 leading-tight h-10">
                    {movie.title}
                </h3>
                <div className="flex items-center justify-between text-[10px] uppercase tracking-widest font-bold text-cream/40">
                    <span>{movie.year}</span>
                    <span className="text-accent font-bold">📍 {movie.city}</span>
                </div>
            </div>
        </motion.div>
    );
};

export default MovieCard;
