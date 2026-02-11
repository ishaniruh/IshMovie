import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Calendar, Ticket } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

const HeroCarousel = ({ movies }) => {
    const navigate = useNavigate();
    // Feature top 5 rated movies
    const featuredMovies = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 5);

    return (
        <div className="relative w-full h-[60vh] md:h-[70vh] mb-12 overflow-hidden rounded-b-[3rem] shadow-2xl shadow-black/50">
            <Swiper
                spaceBetween={0}
                effect={'fade'}
                centeredSlides={true}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                    dynamicBullets: true,
                }}
                modules={[Autoplay, EffectFade, Pagination]}
                className="w-full h-full"
            >
                {featuredMovies.map((movie) => (
                    <SwiperSlide key={movie.id}>
                        <div className="relative w-full h-full">
                            {/* Background Image with Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-warm-black via-warm-black/20 to-transparent z-10" />
                            <div className="absolute inset-0 bg-gradient-to-r from-warm-black/80 via-transparent to-transparent z-10" />
                            <img
                                src={movie.image} // Ensure this is a high-res landscape URL if possible, otherwise poster works
                                alt={movie.title}
                                className="w-full h-full object-cover object-top"
                            />

                            {/* Glassmorphic Info Overlay */}
                            <div className="absolute bottom-0 left-0 right-0 z-20 p-6 md:p-12 lg:p-20 flex flex-col justify-end items-start h-full pointer-events-none">
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    className="max-w-2xl pointer-events-auto"
                                >
                                    <div className="flex items-center space-x-3 mb-4">
                                        <span className="px-3 py-1 bg-accent/20 border border-accent/30 backdrop-blur-md rounded-full text-accent text-xs font-bold uppercase tracking-wider">
                                            Now Showing
                                        </span>
                                        <div className="flex items-center text-cream/80 text-sm font-medium">
                                            <Star size={14} className="text-accent mr-1 fill-accent" />
                                            {movie.rating}/5
                                        </div>
                                    </div>

                                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-black text-cream mb-4 leading-none tracking-tight shadow-black drop-shadow-lg">
                                        {movie.title}
                                    </h1>

                                    <p className="text-cream/70 text-base md:text-lg line-clamp-2 md:line-clamp-none max-w-xl mb-8 font-medium leading-relaxed drop-shadow-md">
                                        {movie.description}
                                    </p>

                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => navigate(`/cinema/${movie.id}`)}
                                            className="group flex items-center gap-3 px-8 py-4 bg-accent text-warm-black font-black rounded-2xl hover:bg-white transition-all shadow-[0_0_40px_-10px_rgba(212,163,115,0.6)] hover:shadow-[0_0_60px_-15px_rgba(255,255,255,0.5)] transform hover:-translate-y-1"
                                        >
                                            <Ticket size={20} className="transition-transform group-hover:rotate-12" />
                                            Book Now
                                        </button>
                                        <div className="hidden md:flex items-center text-cream/40 text-sm font-bold uppercase tracking-widest gap-4 px-6 py-4 border-2 border-cream/5 rounded-2xl bg-warm-black/20 backdrop-blur-sm">
                                            <span className="flex items-center"><Calendar size={14} className="mr-2" /> {movie.year}</span>
                                            <div className="w-1 h-1 bg-cream/20 rounded-full" />
                                            <span>{movie.language}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default HeroCarousel;
