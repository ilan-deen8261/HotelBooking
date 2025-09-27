import React from 'react';
import {  Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import BookingForm from './components/BookingForm';
import Admin from './components/admin';


const App = () => {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<BookingForm />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
  );
};

export default App;
