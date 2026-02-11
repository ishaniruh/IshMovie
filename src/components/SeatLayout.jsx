import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ROWS = 8;
const COLS = 8;
const SEAT_PRICE = 250;

const SeatLayout = ({ selectedSeats, onSeatSelect }) => {
    // Generate a simple static set of "occupied" seats for demo purposes
    const occupiedSeats = ['A3', 'A4', 'C5', 'C6', 'F1', 'F2'];

    const handleSeatClick = (seatId) => {
        if (occupiedSeats.includes(seatId)) return;
        onSeatSelect(seatId);
    };

    const renderSeats = () => {
        let seats = [];
        for (let i = 0; i < ROWS; i++) {
            const rowLabel = String.fromCharCode(65 + i); // A, B, C...
            for (let j = 1; j <= COLS; j++) {
                const seatId = `${rowLabel}${j}`;
                const isOccupied = occupiedSeats.includes(seatId);
                const isSelected = selectedSeats.includes(seatId);

                seats.push(
                    <motion.button
                        key={seatId}
                        whileHover={!isOccupied ? { scale: 1.1 } : {}}
                        whileTap={!isOccupied ? { scale: 0.95 } : {}}
                        onClick={() => handleSeatClick(seatId)}
                        disabled={isOccupied}
                        className={`
                            w-8 h-8 m-1 rounded-t-lg text-[10px] font-bold transition-all flex items-center justify-center
                            ${isOccupied
                                ? 'bg-white/10 text-white/20 cursor-not-allowed'
                                : isSelected
                                    ? 'bg-green-500 text-warm-black shadow-[0_0_15px_rgba(34,197,94,0.6)] border-none transform -translate-y-1'
                                    : 'bg-warm-gray border border-white/20 hover:border-accent hover:text-accent text-cream/50'}
                        `}
                    >
                        {isSelected ? '✓' : `${rowLabel}${j}`}
                    </motion.button>
                );
            }
        }
        return seats;
    };

    return (
        <div className="flex flex-col items-center w-full max-w-lg mx-auto">
            {/* Screen Visual */}
            <div className="w-full h-12 mb-12 relative flex justify-center">
                <div className="w-[80%] h-4 bg-gradient-to-b from-accent/20 to-transparent rounded-t-[50%] blur-sm absolute top-0" />
                <div className="w-[80%] h-1 bg-accent/20 rounded-t-[50%] absolute top-0 shadow-[0_0_20px_rgba(212,163,115,0.4)]" />
                <span className="text-xs text-cream/20 uppercase tracking-[0.3em] font-medium mt-6">Screen This Way</span>
            </div>

            {/* Seat Grid */}
            <div className="grid grid-cols-8 gap-y-2 gap-x-1 mb-8">
                {renderSeats()}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 text-xs text-cream/50 font-medium">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-t-sm bg-warm-gray border border-white/20" />
                    <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-t-sm bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                    <span>Selected</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-t-sm bg-white/10" />
                    <span>Occupied</span>
                </div>
            </div>

            {/* Summary */}
            <div className="mt-8 p-4 w-full bg-white/5 rounded-2xl border border-white/5 flex justify-between items-center backdrop-blur-sm">
                <div>
                    <span className="text-xs text-cream/40 uppercase tracking-widest block mb-1">Total Price</span>
                    <span className="text-xl font-serif font-bold text-cream">
                        ₹ {selectedSeats.length * SEAT_PRICE}
                    </span>
                </div>
                <div className="text-right">
                    <span className="text-xs text-cream/40 uppercase tracking-widest block mb-1">Seats</span>
                    <span className="text-accent font-bold">
                        {selectedSeats.length > 0 ? selectedSeats.join(', ') : '-'}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default SeatLayout;
