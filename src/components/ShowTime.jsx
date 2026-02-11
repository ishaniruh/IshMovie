import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies, cinemaHalls, showTimings } from '../data/movies';
import { ChevronLeft, Clock, CalendarCheck, Ticket, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { saveBooking, getCurrentUser } from '../utils/localStorage';
import SeatLayout from './SeatLayout';

const ShowTime = () => {
    const { movieId, hallId } = useParams();
    const navigate = useNavigate();
    const [selectedTime, setSelectedTime] = useState('');
    const [selectedSeats, setSelectedSeats] = useState([]);

    const movie = movies.find(m => m.id === parseInt(movieId));
    const hall = cinemaHalls.find(h => h.id === parseInt(hallId));
    const user = getCurrentUser();

    if (!movie || !hall) return <div className="text-cream text-center mt-20 font-serif">Invalid selection</div>;

    const toggleSeat = (seatId) => {
        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(selectedSeats.filter(id => id !== seatId));
        } else {
            setSelectedSeats([...selectedSeats, seatId]);
        }
    };

    const handleBooking = () => {
        if (!selectedTime || selectedSeats.length === 0) return;

        const booking = {
            id: Date.now(),
            user: user?.name || 'Guest',
            movie: movie.title,
            city: movie.city,
            cinema: hall.name,
            date: new Date().toLocaleDateString(),
            time: selectedTime,
            seats: selectedSeats,
            totalPrice: selectedSeats.length * 250
        };

        saveBooking(booking);
        navigate('/success');
    };

    const totalPrice = selectedSeats.length * 250;

    return (
        <div className="min-h-screen bg-gradient-to-b from-warm-black via-warm-black to-warm-gray pb-32 relative overflow-hidden">
            {/* Background decorations */}
            <div className="fixed inset-0 pointer-events-none opacity-20">
                <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-900 rounded-full blur-3xl" />
            </div>

            {/* Netflix-style Header */}
            <header className="relative z-20 sticky top-0 bg-gradient-to-b from-black/80 to-black/40 backdrop-blur-md border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <button
                        onClick={() => navigate(`/cinema/${movieId}`)}
                        className="back-btn p-3 bg-white/10 hover:bg-white/20 rounded-full text-cream/70 hover:text-cream transition-all inline-flex mb-4"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <div className="space-y-2">
                        <h1 className="text-4xl font-serif font-black text-cream">Book Your Show</h1>
                        <p className="text-cream/60 font-medium">{movie.title} • {hall.name}</p>
                    </div>
                </div>
            </header>

            {/* Progress Indicators */}
            <div className="relative z-10 px-6 mt-8 max-w-7xl mx-auto mb-12">
                <div className="flex items-center justify-between">
                    {[
                        { step: 1, label: 'Select Time', done: selectedTime !== '' },
                        { step: 2, label: 'Choose Seats', done: selectedSeats.length > 0 },
                        { step: 3, label: 'Confirm', done: false }
                    ].map((item, index) => (
                        <motion.div key={index} className="flex items-center flex-1">
                            <div className="flex flex-col items-center">
                                <motion.div
                                    initial={{ scale: 0.8 }}
                                    animate={{ scale: item.done ? 1.1 : 1 }}
                                    className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm transition-all ${
                                        item.done 
                                            ? 'bg-accent text-warm-black' 
                                            : 'bg-warm-gray text-cream border-2 border-white/10'
                                    }`}
                                >
                                    {item.step}
                                </motion.div>
                                <p className="text-xs font-bold text-cream/60 mt-2 text-center">{item.label}</p>
                            </div>
                            {index < 2 && (
                                <div className={`flex-1 h-0.5 mx-4 ${item.done ? 'bg-accent' : 'bg-white/10'}`} />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <main className="relative z-10 px-6 max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Section - Time & Seats */}
                    <div className="lg:col-span-2 space-y-12">
                        {/* Show Timings */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-warm-gray/40 border border-white/5 rounded-2xl p-8 backdrop-blur-xl"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-accent/20 rounded-lg">
                                    <Clock size={20} className="text-accent" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-serif font-bold text-cream">Select Time</h3>
                                    <p className="text-cream/50 text-sm">Today, {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                                {showTimings.map((time, index) => (
                                    <motion.button
                                        key={time}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: index * 0.05 }}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setSelectedTime(time)}
                                        className={`px-4 py-3 rounded-xl font-bold transition-all border-2 ${
                                            selectedTime === time
                                                ? 'bg-accent border-accent text-warm-black shadow-lg shadow-accent/20'
                                                : 'bg-black/30 border-white/10 text-cream hover:border-white/20'
                                        }`}
                                    >
                                        {time}
                                    </motion.button>
                                ))}
                            </div>
                        </motion.section>

                        {/* Seat Selection */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-warm-gray/40 border border-white/5 rounded-2xl p-8 backdrop-blur-xl"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-accent/20 rounded-lg">
                                    <Ticket size={20} className="text-accent" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-serif font-bold text-cream">Select Your Seats</h3>
                                    <p className="text-cream/50 text-sm">{selectedSeats.length} seat{selectedSeats.length !== 1 ? 's' : ''} selected</p>
                                </div>
                            </div>
                            
                            {/* Seat Legend */}
                            <div className="flex gap-6 mb-8 flex-wrap">
                                <div className="flex items-center gap-2 text-sm">
                                    <div className="w-4 h-4 bg-cream/30 rounded border border-white/20" />
                                    <span className="text-cream/70">Available</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <div className="w-4 h-4 bg-accent rounded" />
                                    <span className="text-cream/70">Selected</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <div className="w-4 h-4 bg-red-500/30 rounded border border-red-500" />
                                    <span className="text-cream/70">Booked</span>
                                </div>
                            </div>

                            <SeatLayout selectedSeats={selectedSeats} onSeatSelect={toggleSeat} />
                        </motion.section>
                    </div>

                    {/* Right Section - Booking Summary */}
                    <motion.aside
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-1"
                    >
                        <div className="sticky top-32 bg-gradient-to-br from-warm-gray/60 to-warm-gray/40 border border-accent/30 rounded-2xl p-6 backdrop-blur-xl space-y-6">
                            {/* Movie Poster */}
                            <img 
                                src={movie.poster}
                                alt={movie.title}
                                className="w-full aspect-[2/3] object-cover rounded-xl shadow-lg shadow-black/50"
                            />

                            {/* Booking Details */}
                            <div className="space-y-4 border-t border-white/10 pt-6">
                                <div>
                                    <p className="text-cream/50 text-xs uppercase tracking-widest font-bold mb-1">Movie</p>
                                    <p className="text-cream font-serif font-bold text-lg line-clamp-2">{movie.title}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-cream/50 text-xs uppercase tracking-widest font-bold mb-1">Timing</p>
                                        <p className="text-cream font-bold text-lg">
                                            {selectedTime || '—'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-cream/50 text-xs uppercase tracking-widest font-bold mb-1">Seats</p>
                                        <p className="text-cream font-bold text-lg">
                                            {selectedSeats.length || '0'}
                                        </p>
                                    </div>
                                </div>

                                {selectedSeats.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="bg-black/30 rounded-lg p-3 border border-white/5"
                                    >
                                        <p className="text-cream/50 text-xs uppercase tracking-widest font-bold mb-2">Your Seats</p>
                                        <p className="text-cream font-mono text-sm font-bold">
                                            {selectedSeats.join(', ')}
                                        </p>
                                    </motion.div>
                                )}

                                <div className="border-t border-white/10 pt-4">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-cream/50 text-sm">Subtotal</span>
                                        <span className="text-cream font-bold">₹{totalPrice || 0}</span>
                                    </div>
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-cream/50 text-sm">Tax & Fees</span>
                                        <span className="text-cream font-bold">₹{Math.round(totalPrice * 0.18)}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-lg border-t border-white/10 pt-4">
                                        <span className="text-cream font-bold">Total</span>
                                        <span className="text-accent font-serif font-black text-2xl">
                                            ₹{totalPrice + Math.round(totalPrice * 0.18)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* CTA Button */}
                            <motion.button
                                whileHover={{ scale: selectedTime && selectedSeats.length > 0 ? 1.02 : 1 }}
                                whileTap={{ scale: selectedTime && selectedSeats.length > 0 ? 0.98 : 1 }}
                                disabled={!selectedTime || selectedSeats.length === 0}
                                onClick={handleBooking}
                                className="w-full py-4 bg-accent text-warm-black font-black rounded-xl hover:bg-white transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-accent/20 disabled:shadow-none text-lg"
                            >
                                Confirm Booking
                            </motion.button>

                            {(!selectedTime || selectedSeats.length === 0) && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-start gap-2 bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3"
                                >
                                    <AlertCircle size={16} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                                    <p className="text-yellow-600 text-xs leading-relaxed">
                                        {!selectedTime ? 'Select a show time' : 'Select at least one seat'} to continue
                                    </p>
                                </motion.div>
                            )}
                        </div>
                    </motion.aside>
                </div>
            </main>
        </div>
    );
};

export default ShowTime;
