import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import CinemaList from './components/CinemaList';
import ShowTime from './components/ShowTime';
import BookingSuccess from './components/BookingSuccess';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/cinema/:movieId" element={<CinemaList />} />
        <Route path="/checkout/:movieId/:hallId" element={<ShowTime />} />
        <Route path="/success" element={<BookingSuccess />} />
        <Route path="/booking-success" element={<Navigate to="/success" />} />
      </Routes>
    </Router>
  );
};

export default App;
