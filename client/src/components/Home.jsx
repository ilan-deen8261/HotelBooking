import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import './Home.css';
import axios from 'axios';


const Home = () => {
    const [Hotels, setHotels] = useState([]);

    useEffect(() => {
        fetchHotels();
    }, []);

    const fetchHotels = async () => {
        try {
            const response = await axios.get('http://localhost:8000/api/hotels');
            setHotels(response.data)
        } catch (error) {
            console.error('Error fetching hotels:', error);
        }
    };

    return (
        <div className="container">
            <h1>Welcome to Hotel Booking System</h1>
            <br />
            <h2>Available Hotels</h2>
            <div className="hotel-list">
                {Hotels.map((hotel, index) => (
                    <div key={index} className="hotel-card">
                        <img
                            src={`http://localhost:8000/uploads/${hotel.hotelImage}`}
                            alt={hotel.hotelName}
                            className="hotel-image"
                        />
                        <div className="hotel-name">{hotel.hotelName}</div>
                    </div>
                ))}
            </div>
            <br /><br />
            <div className="navigation">
                <a href="/book" className="nav-link">Book a Hotel</a>
            </div>

            

        </div>
    );
};

export default Home
