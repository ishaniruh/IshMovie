import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies, cinemaHalls } from '../data/movies';
import { MapPin, ChevronLeft, Star, MapPin as Location, Armchair } from 'lucide-react';
import { motion } from 'framer-motion';

const CinemaList = () => {
    const { movieId } = useParams();
    const navigate = useNavigate();
    const movie = movies.find(m => m.id === parseInt(movieId));

    if (!movie) return <div className="text-cream text-center mt-20 font-serif">Movie not found</div>;

    // Filter cinema halls by the movie's city
    const filteredHalls = cinemaHalls.filter(hall => hall.city === movie.city);

    return (
        <div className="min-h-screen bg-gradient-to-b from-warm-black via-warm-black to-warm-gray pb-24 relative overflow-hidden">
            {/* Background gradient decorations */}
            <div className="fixed inset-0 pointer-events-none opacity-30">
                <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-900 rounded-full blur-3xl" />
            </div>

            {/* Netflix-style Header */}
            <header className="relative z-10 sticky top-0 bg-gradient-to-b from-black/80 to-black/40 backdrop-blur-md border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="back-btn p-3 bg-white/10 hover:bg-white/20 rounded-full text-cream/70 hover:text-cream transition-all inline-flex mb-4"
                        title="Go back"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <div className="space-y-2">
                        <h1 className="text-4xl font-serif font-black text-cream">Select a Cinema</h1>
                        <p className="text-cream/60 font-medium flex items-center gap-2">
                            <Star size={16} className="text-accent" fill="currentColor" />
                            {movie.title} <span className="text-accent text-lg">•</span> {movie.city}
                        </p>
                    </div>
                </div>
            </header>

            {/* Movie Preview Card */}
            <div className="relative z-10 px-6 mt-8 max-w-7xl mx-auto mb-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-r from-black/50 to-transparent border border-white/5 rounded-2xl overflow-hidden backdrop-blur-xl p-6 flex gap-6 items-center"
                >
                    <img 
                        src={movie.poster} 
                        alt={movie.title}
                        className="w-32 h-48 object-cover rounded-lg shadow-lg shadow-black/50"
                    />
                    <div className="flex-1">
                        <h2 className="text-3xl font-serif font-black text-cream mb-2">{movie.title}</h2>
                        <div className="flex gap-4 text-cream/70 text-sm font-medium mb-4">
                            <span className="flex items-center gap-1"><Star size={14} className="text-accent" fill="currentColor" /> {movie.rating}/5</span>
                            <span>•</span>
                            <span>{movie.year}</span>
                            <span>•</span>
                            <span>{movie.language}</span>
                        </div>
                        <p className="text-cream/60 line-clamp-2">{movie.description}</p>
                    </div>
                </motion.div>
            </div>

            {/* Cinema Halls Grid */}
            <main className="relative z-10 px-6 max-w-7xl mx-auto">
                <div className="mb-8">
                    <h3 className="text-2xl font-serif font-bold text-cream mb-2">Available Cinemas</h3>
                    <p className="text-cream/50 text-sm">{filteredHalls.length} cinema{filteredHalls.length !== 1 ? 's' : ''} available in {movie.city}</p>
                </div>

                {filteredHalls.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        {filteredHalls.map((hall, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                key={hall.id}
                                whileHover={{ y: -8 }}
                                onClick={() => navigate(`/checkout/${movieId}/${hall.id}`)}
                                className="cinema-card group cursor-pointer"
                            >
                                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-warm-gray to-warm-black border border-white/10 p-6 h-full hover:border-accent/50 transition-all shadow-xl hover:shadow-2xl hover:shadow-accent/20">
                                    {/* Gradient overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    
                                    {/* Content */}
                                    <div className="relative z-10">
                                        {/* Cinema Icon */}
                                        <div className="mb-4 inline-flex p-3 bg-accent/20 rounded-lg">
                                            <Armchair size={24} className="text-accent" />
                                        </div>

                                        {/* Cinema Name */}
                                        <h3 className="text-2xl font-serif font-bold text-cream mb-3 group-hover:text-accent transition-colors">
                                            {hall.name}
                                        </h3>

                                        {/* Location */}
                                        <p className="flex items-center text-cream/70 font-medium mb-4 group-hover:text-cream transition-colors">
                                            <Location size={18} className="mr-2 text-accent flex-shrink-0" />
                                            {hall.location}
                                        </p>

                                        {/* Features */}
                                        <div className="space-y-2 mb-6 text-sm text-cream/60">
                                            <p className="flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                                Premium Sound & Projection
                                            </p>
                                            <p className="flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                                Comfortable Seating
                                            </p>
                                        </div>

                                        {/* CTA Button */}
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="w-full py-3 bg-accent text-warm-black font-black rounded-xl hover:bg-white transition-colors shadow-lg shadow-accent/20 group-hover:shadow-accent/40"
                                        >
                                            Select Cinema
                                        </motion.button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-24"
                    >
                        <div className="text-6xl mb-4">🎬</div>
                        <p className="text-cream/50 font-serif text-xl">No cinema halls available for {movie.city}</p>
                        <p className="text-cream/30 text-sm mt-2">Check back later for updates</p>
                    </motion.div>
                )}
            </main>
        </div>
    );
};

export default CinemaList;
