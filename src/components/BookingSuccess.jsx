import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Home, MapPin, Calendar, Clock, Ticket, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { getBookings } from '../utils/localStorage';

const BookingSuccess = () => {
    const navigate = useNavigate();
    const lastBooking = getBookings().pop();

    useEffect(() => {
        if (!lastBooking) navigate('/dashboard');
    }, [lastBooking, navigate]);

    if (!lastBooking) return null;

    // Confetti animation
    const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.3,
        duration: 2 + Math.random() * 1
    }));

    return (
        <div className="success-container relative min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-warm-black via-warm-black to-warm-gray overflow-hidden">
            {/* Animated Background */}
            <div className="fixed inset-0 pointer-events-none opacity-40">
                <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-900 rounded-full blur-3xl animate-pulse" />
            </div>

            {/* Confetti Animation */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                {confettiPieces.map(piece => (
                    <motion.div
                        key={piece.id}
                        initial={{ y: -20, opacity: 1, rotate: 0 }}
                        animate={{ y: window.innerHeight + 20, opacity: 0, rotate: 720 }}
                        transition={{ duration: piece.duration, delay: piece.delay, ease: 'easeIn' }}
                        className="absolute w-2 h-2 rounded-full"
                        style={{
                            left: `${piece.left}%`,
                            background: [piece.id % 2 === 0 ? '#d4a373' : '#f4f1ea'][0]
                        }}
                    />
                ))}
            </div>

            {/* Main Content */}
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="relative z-10 w-full max-w-2xl"
            >
                {/* Success Badge */}
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                        className="relative inline-flex mb-8"
                    >
                        <div className="absolute inset-0 bg-accent/30 rounded-full blur-2xl animate-pulse" />
                        <div className="relative p-6 rounded-full bg-gradient-to-br from-accent to-yellow-500 border-4 border-warm-black shadow-2xl shadow-accent/50">
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 0.6, delay: 0.5 }}
                            >
                                <CheckCircle size={64} className="text-warm-black" fill="currentColor" />
                            </motion.div>
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-6xl font-serif font-black text-cream mb-4 tracking-tight drop-shadow-lg"
                    >
                        Booking Confirmed!
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="text-cream/70 text-lg font-medium"
                    >
                        Your movie experience waiting for you
                    </motion.p>
                </div>

                {/* Ticket Card */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="relative mb-8 group"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="relative bg-gradient-to-br from-cream to-amber-50 text-warm-black rounded-3xl overflow-hidden shadow-2xl shadow-black/50 p-8 md:p-12 space-y-6">
                        {/* Header */}
                        <div className="border-b-2 border-dashed border-warm-black/20 pb-6">
                            <p className="text-xs uppercase tracking-[0.2em] font-black text-warm-black/40 mb-2">ADMIT ONE</p>
                            <h2 className="text-4xl md:text-5xl font-serif font-black text-warm-black leading-tight">
                                {lastBooking.movie}
                            </h2>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div>
                                <p className="text-xs uppercase tracking-widest font-bold text-warm-black/50 mb-2 flex items-center gap-1">
                                    <MapPin size={12} /> Cinema
                                </p>
                                <p className="font-serif font-black text-warm-black text-lg">{lastBooking.cinema}</p>
                                <p className="text-xs text-warm-black/60">{lastBooking.city}</p>
                            </div>

                            <div>
                                <p className="text-xs uppercase tracking-widest font-bold text-warm-black/50 mb-2 flex items-center gap-1">
                                    <Calendar size={12} /> Date
                                </p>
                                <p className="font-serif font-black text-warm-black text-lg">{lastBooking.date}</p>
                                <p className="text-xs text-warm-black/60">Today</p>
                            </div>

                            <div>
                                <p className="text-xs uppercase tracking-widest font-bold text-warm-black/50 mb-2 flex items-center gap-1">
                                    <Clock size={12} /> Time
                                </p>
                                <p className="font-serif font-black text-warm-black text-lg">{lastBooking.time}</p>
                                <p className="text-xs text-warm-black/60">Show Time</p>
                            </div>

                            <div>
                                <p className="text-xs uppercase tracking-widest font-bold text-warm-black/50 mb-2 flex items-center gap-1">
                                    <Ticket size={12} /> Seats
                                </p>
                                <p className="font-serif font-black text-warm-black text-lg">
                                    {lastBooking.seats?.length ?? 0}
                                </p>
                                <p className="text-xs text-warm-black/60">Reserved</p>
                            </div>
                        </div>

                        {/* Seats Details */}
                        <div className="bg-warm-black/5 rounded-xl p-4 border border-warm-black/10">
                            <p className="text-xs uppercase tracking-widest font-bold text-warm-black/50 mb-2">Your Seats</p>
                            <p className="font-mono font-black text-warm-black text-base">
                                {lastBooking.seats?.join(', ') || 'General Seating'}
                            </p>
                        </div>

                        {/* Total & Barcode */}
                        <div className="border-t-2 border-dashed border-warm-black/20 pt-6 flex items-center justify-between">
                            <div>
                                <p className="text-xs uppercase tracking-widest font-bold text-warm-black/50 mb-1">Total Amount</p>
                                <p className="font-serif font-black text-3xl text-accent">₹ {lastBooking.totalPrice}</p>
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-widest font-bold text-warm-black/50 mb-2">Ref ID</p>
                                <p className="font-mono font-bold text-warm-black text-sm">#{lastBooking.id.toString().slice(-8)}</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/dashboard')}
                        className="flex items-center justify-center gap-2 px-8 py-4 bg-accent text-warm-black font-black rounded-2xl hover:bg-white transition-all shadow-lg shadow-accent/20 text-lg"
                    >
                        <Home size={20} />
                        Back to Dashboard
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center gap-2 px-8 py-4 bg-white/10 border border-white/20 text-cream rounded-2xl hover:bg-white/20 transition-all backdrop-blur-md font-bold text-lg"
                    >
                        <Share2 size={20} />
                        Share
                    </motion.button>
                </motion.div>

                {/* Footer Message */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="text-center text-cream/50 text-sm mt-8 font-medium"
                >
                    Check your email for the booking confirmation. See you at the cinema! 🎬
                </motion.p>
            </motion.div>
        </div>
    );
};

export default BookingSuccess;
