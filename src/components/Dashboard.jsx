import React, { useState, useEffect } from 'react';
import { movies } from '../data/movies';
import MovieCard from './MovieCard';
import MovieRow from './MovieRow';
import { Search, MapPin, LogOut, Flame, Star, Zap, TrendingUp, Film, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../utils/localStorage';
import HeroCarousel from './HeroCarousel';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [cityFilter, setCityFilter] = useState('');
    const [showSearchResults, setShowSearchResults] = useState(false);
    const [selectedGenre, setSelectedGenre] = useState('all');
    const [watchlist, setWatchlist] = useState([]);
    const navigate = useNavigate();
    const user = getCurrentUser();

    useEffect(() => {
        if (!user) navigate('/login');
    }, [user, navigate]);

    const handleLogout = () => {
        logoutUser();
        navigate('/login');
    };

    // Category-based sections
    const trendingMovies = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 12);
    const topRatedMovies = [...movies].filter(m => m.rating >= 4.8).slice(0, 10);
    const recentMovies = [...movies].sort((a, b) => b.year - a.year).slice(0, 10);

    // Genre-based sections
    const actionMovies = movies.filter(m => m.genre.includes('Action')).slice(0, 10);
    const scifiMovies = movies.filter(m => m.genre.includes('Sci-Fi')).slice(0, 10);
    const crimeMovies = movies.filter(m => m.genre.includes('Crime')).slice(0, 10);

    // Featured movies (high-rated)
    const featuredMovies = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 6);

    const filteredMovies = searchTerm.trim() ? movies.filter(movie =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (cityFilter === '' || movie.city === cityFilter)
    ) : [];

    const cities = [...new Set(movies.map(m => m.city))];
    const genres = ['all', 'Action', 'Sci-Fi', 'Crime'];

    const getGenreIcon = (genre) => {
        switch (genre) {
            case 'all': return <Film size={18} />;
            case 'Action': return <Zap size={18} />;
            case 'Sci-Fi': return <TrendingUp size={18} />;
            case 'Crime': return <Flame size={18} />;
            default: return <Film size={18} />;
        }
    };

    return (
        <div className="dashboard-container relative min-h-screen bg-warm-black overflow-x-hidden">
            {/* Animated gradient background */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-warm-black via-warm-black to-warm-gray opacity-80" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-900/5 rounded-full blur-3xl animate-pulse" />
            </div>

            {/* Enhanced Fixed Navigation */}
            <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-gradient-to-b from-black/95 to-black/50 backdrop-blur-md border-b border-white/5 shadow-2xl">
                <div className="w-full max-w-8xl mx-auto px-6 h-20 flex items-center justify-between">
                    <motion.div
                        className="nav-brand flex items-center gap-3 cursor-pointer"
                        whileHover={{ scale: 1.05 }}
                        onClick={() => navigate('/dashboard')}
                    >
                        <div className="text-4xl font-serif font-black bg-gradient-to-r from-accent to-yellow-500 bg-clip-text text-transparent drop-shadow-lg">M</div>
                        <div>
                            <div className="text-xl font-serif font-black text-cream tracking-tight">MovieMate</div>
                            <div className="text-xs text-accent font-bold">Cinema Booking</div>
                        </div>
                    </motion.div>
                    <div className="nav-actions flex items-center gap-4 md:gap-6">
                        <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                            <span className="text-xs font-bold text-accent uppercase tracking-wider">Welcome</span>
                            <span className="text-sm font-bold text-cream">{user?.name}</span>
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleLogout}
                            className="logout-btn p-3 hover:bg-red-500/10 rounded-full text-cream/70 hover:text-red-400 transition-colors border border-transparent hover:border-red-400/20"
                            title="Logout"
                        >
                            <LogOut size={20} />
                        </motion.button>
                    </div>
                </div>
            </nav>

            {/* Hero Section with Featured Movie */}
            <div className="pt-20 relative z-10">
                <HeroCarousel movies={movies} />
            </div>

            {/* Search & Filter Section */}
            <div className="relative z-30 px-4 md:px-6 mt-8 mb-20 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-panel p-6 md:p-10 rounded-[2rem] shadow-xl shadow-black/40 border border-white/5 bg-warm-black/40 backdrop-blur-md space-y-8"
                >
                    {/* Search & City Filter */}
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="search-bar flex-1 relative group">
                            <input
                                type="text"
                                placeholder="Search your favorite movies..."
                                className="w-full pl-12 pr-4 py-3 md:py-4 bg-black/40 border-2 border-white/5 rounded-2xl focus:border-accent/50 focus:bg-black/60 focus:outline-none text-cream placeholder-cream/30 transition-all font-medium"
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setShowSearchResults(true);
                                }}
                                onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
                            />
                        </div>
                        <div className="city-filter relative group">
                            <MapPin size={20} className="filter-icon absolute left-4 top-1/2 -translate-y-1/2 text-cream/40 group-focus-within:text-accent transition-colors" />
                            <select
                                className="w-full md:w-56 pl-12 pr-4 py-3 md:py-4 bg-black/40 border-2 border-white/5 rounded-2xl focus:border-accent/50 focus:bg-black/60 focus:outline-none text-cream appearance-none cursor-pointer transition-all font-medium"
                                value={cityFilter}
                                onChange={(e) => setCityFilter(e.target.value)}
                            >
                                <option value="">All Cities</option>
                                {cities.map(city => (
                                    <option key={city} value={city}>{city}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Genre Quick Filters */}
                    <div className="flex gap-2 flex-wrap">
                        {genres.map(genre => (
                            <motion.button
                                key={genre}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setSelectedGenre(genre)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold uppercase text-xs tracking-wider transition-all border-2 ${selectedGenre === genre
                                    ? 'bg-accent text-warm-black border-accent shadow-lg shadow-accent/20'
                                    : 'bg-black/20 text-cream border-white/10 hover:border-accent/50'
                                    }`}
                            >
                                {getGenreIcon(genre)}
                                {genre === 'all' ? 'All Movies' : genre}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Search Results Section */}
            {showSearchResults && filteredMovies.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative z-20 px-4 md:px-6 mb-16 max-w-8xl mx-auto"
                >
                    <div className="bg-gradient-to-br from-warm-gray/40 to-warm-black/40 border border-accent/20 rounded-3xl p-8 backdrop-blur-xl">
                        <h3 className="text-2xl font-serif font-bold text-cream mb-2">
                            Search Results
                        </h3>
                        <p className="text-accent text-sm font-bold mb-6">Found {filteredMovies.length} movie{filteredMovies.length !== 1 ? 's' : ''}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredMovies.slice(0, 8).map((movie, index) => (
                                <motion.div
                                    key={movie.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <MovieCard movie={movie} />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Featured Highlights Section */}
            {!searchTerm && (
                <div className="relative z-10 px-4 md:px-6 mb-16 max-w-8xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        <div className="flex items-end justify-between">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-serif font-black text-cream mb-2 flex items-center gap-3">
                                    <Star size={32} className="text-accent" fill="currentColor" />
                                    Premium Picks
                                </h2>
                                <p className="text-cream/60 font-medium">Handpicked collection of the best movies</p>
                            </div>
                        </div>

                        {/* Featured Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {featuredMovies.slice(0, 3).map((movie, index) => (
                                <motion.div
                                    key={movie.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -8 }}
                                    onClick={() => navigate(`/cinema/${movie.id}`)}
                                    className="group cursor-pointer"
                                >
                                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-warm-gray to-warm-black border border-white/10 p-6 hover:border-accent/50 transition-all shadow-xl hover:shadow-2xl hover:shadow-accent/20 h-full">
                                        {/* Background Image (dimmed) */}
                                        <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                                            <img src={movie.poster} alt="" className="w-full h-full object-cover" />
                                        </div>

                                        {/* Content */}
                                        <div className="relative z-10 space-y-4">
                                            <div className="flex items-start justify-between">
                                                <div className="flex items-center gap-2 px-3 py-1.5 bg-accent/20 rounded-full border border-accent/30">
                                                    <Flame size={14} className="text-accent" />
                                                    <span className="text-xs font-bold text-accent uppercase">Trending</span>
                                                </div>
                                                <div className="flex items-center gap-1 px-3 py-1.5 bg-black/40 backdrop-blur rounded-full border border-white/10">
                                                    <Star size={14} className="text-accent" fill="currentColor" />
                                                    <span className="text-xs font-bold text-accent">{movie.rating}</span>
                                                </div>
                                            </div>

                                            <img src={movie.poster} alt={movie.title} className="w-full aspect-[2/3] object-cover rounded-xl shadow-lg" />

                                            <div>
                                                <h3 className="text-xl font-serif font-black text-cream mb-2 group-hover:text-accent transition-colors line-clamp-2">
                                                    {movie.title}
                                                </h3>
                                                <p className="text-cream/60 text-sm font-medium line-clamp-2">
                                                    {movie.genre}
                                                </p>
                                                <p className="text-cream/50 text-xs mt-2">
                                                    📍 {movie.city} • {movie.year}
                                                </p>
                                            </div>

                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                className="w-full py-3 bg-accent text-warm-black font-black rounded-xl hover:bg-white transition-colors shadow-lg shadow-accent/20"
                                            >
                                                Book Now
                                            </motion.button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Main Content - Netflix Style Categories */}
            <main className="relative z-10 px-4 md:px-6 pb-20 max-w-8xl mx-auto">
                {!searchTerm && (
                    <>
                        {/* Trending Now Section */}
                        <MovieRow
                            title="Trending Now"
                            movies={trendingMovies}
                            subtitle="Most popular this week"
                        />

                        {/* Top Rated Section */}
                        <MovieRow
                            title="Top Rated"
                            movies={topRatedMovies}
                            subtitle="Highest rated movies"
                        />

                        {/* Action Movies */}
                        {actionMovies.length > 0 && (
                            <MovieRow
                                title="Action Packed"
                                movies={actionMovies}
                                subtitle="Adrenaline-pumping blockbusters"
                            />
                        )}

                        {/* Sci-Fi Movies */}
                        {scifiMovies.length > 0 && (
                            <MovieRow
                                title="Sci-Fi & Adventure"
                                movies={scifiMovies}
                                subtitle="Explore new worlds"
                            />
                        )}

                        {/* Crime Movies */}
                        {crimeMovies.length > 0 && (
                            <MovieRow
                                title="Crime & Drama"
                                movies={crimeMovies}
                                subtitle="Gripping stories"
                            />
                        )}

                        {/* Recently Added */}
                        <MovieRow
                            title="Recently Added"
                            movies={recentMovies}
                            subtitle="New films added recently"
                        />
                    </>
                )}
            </main>

            {/* No Results State */}
            {filteredMovies.length === 0 && searchTerm && showSearchResults && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 no-results text-center py-32 max-w-7xl mx-auto"
                >
                    <div className="text-8xl mb-6 opacity-20">🎬</div>
                    <h3 className="text-cream/50 font-serif text-2xl mb-2">No movies found for "{searchTerm}"</h3>
                    <p className="text-cream/30 text-base">Try searching with different keywords or browse our collections</p>
                </motion.div>
            )}
        </div>
    );
};

export default Dashboard;
