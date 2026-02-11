import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';
import { motion, AnimatePresence } from 'framer-motion';

const MovieRow = ({ title, movies, subtitle }) => {
    const scrollRef = useRef(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);
    const [isHovered, setIsHovered] = useState(false);

    const handleScroll = () => {
        if (!scrollRef.current) return;
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        setShowLeftArrow(scrollLeft > 0);
        setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 20);
    };

    const scroll = (direction) => {
        if (!scrollRef.current) return;
        const scrollAmount = 400;
        const newPosition = direction === 'left' 
            ? scrollRef.current.scrollLeft - scrollAmount 
            : scrollRef.current.scrollLeft + scrollAmount;
        
        scrollRef.current.scrollTo({
            left: newPosition,
            behavior: 'smooth'
        });
    };

    if (!movies || movies.length === 0) return null;

    return (
        <motion.section 
            className="mb-16 group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Section Header with Icon */}
            <motion.div 
                className="px-2 mb-6"
                whileHover={{ x: 8 }}
            >
                <div className="flex items-center gap-3 mb-2">
                    <div className="h-1 w-12 bg-gradient-to-r from-accent to-transparent rounded-full" />
                    <h2 className="text-2xl md:text-3xl font-serif font-black text-cream">
                        {title}
                    </h2>
                </div>
                {subtitle && (
                    <p className="text-cream/50 text-sm font-medium ml-15 md:ml-16">{subtitle}</p>
                )}
            </motion.div>

            {/* Scroll Container with Navigation Arrows */}
            <div 
                className="relative group/scroll"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {/* Left Arrow */}
                <AnimatePresence>
                    {showLeftArrow && (
                        <motion.button
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            whileHover={{ scale: 1.15, x: -4 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => scroll('left')}
                            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-3 bg-gradient-to-r from-black/80 to-transparent hover:from-black text-white rounded-full transition-all shadow-lg backdrop-blur-md"
                        >
                            <ChevronLeft size={28} />
                        </motion.button>
                    )}
                </AnimatePresence>

                {/* Movies Container */}
                <div
                    ref={scrollRef}
                    onScroll={handleScroll}
                    className="flex gap-4 md:gap-6 overflow-x-scroll scroll-smooth scrollbar-hidden pb-2 px-1"
                    style={{
                        scrollBehavior: 'smooth',
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none'
                    }}
                >
                    {movies.map((movie, index) => (
                        <motion.div
                            key={movie.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.02 }}
                            viewport={{ once: true, margin: "100px" }}
                            className="flex-shrink-0 w-40 md:w-48 lg:w-56"
                        >
                            <MovieCard movie={movie} />
                        </motion.div>
                    ))}
                </div>

                {/* Right Arrow */}
                <AnimatePresence>
                    {showRightArrow && (
                        <motion.button
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            whileHover={{ scale: 1.15, x: 4 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => scroll('right')}
                            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-3 bg-gradient-to-l from-black/80 to-transparent hover:from-black text-white rounded-full transition-all shadow-lg backdrop-blur-md"
                        >
                            <ChevronRight size={28} />
                        </motion.button>
                    )}
                </AnimatePresence>

                {/* Gradient Fade Effect */}
                <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-warm-black via-warm-black/50 to-transparent pointer-events-none z-10 rounded-l-2xl" />
                <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-warm-black via-warm-black/50 to-transparent pointer-events-none z-10 rounded-r-2xl" />
            </div>
        </motion.section>
    );
};

export default MovieRow;
