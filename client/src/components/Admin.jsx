import axios from 'axios';
import React, { useEffect, useState } from 'react';
import './Admin.css'; // 🔥 import CSS file

const Admin = () => {
  const [bookings, setBookings] = useState([]);
  const [hotelName, setHotelName] = useState('');
  const [hotelImage, setHotelImage] = useState(null);
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    fetchBookings();
    fetchHotels();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/admin/bookings');
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching Bookings:', error);
    }
  };

  const fetchHotels = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/hotels/');
      setHotels(response.data);
    } catch (error) {
      console.error('Error fetching hotels:', error);
    }
  };

  const handleHotelSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('hotelName', hotelName);
    formData.append('hotelImage', hotelImage);

    try {
      await axios.post('http://localhost:8000/api/hotels/', formData, {
        headers: {
          "Content-Type": 'multipart/form-data',
        },
      });
      fetchHotels();
      setHotelName('');
      setHotelImage(null);
    } catch (error) {
      console.error('Error adding hotel:', error);
    }
  };

  const handleDeleteHotel = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/hotels/${id}`);
      fetchHotels();
    } catch (error) {
      console.error('Error deleting hotel:', error.response ?
        error.response.data : error.message);
    }
  };

  return (
    <div className='admin-container'>
      <h1 className='page-title'>Booking Details</h1>
      <table className='booking-table'>
        <thead>
          <tr>
            <th>Hotel Name</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Customer Name</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking, index) => (
            <tr key={index}>
              <td>{booking.hotelName}</td>
              <td>{new Date(booking.startDate).toLocaleDateString()}</td>
              <td>{new Date(booking.endDate).toLocaleDateString()}</td>
              <td>{booking.customerName}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h1 className='section-title'>Manage Hotels</h1>
      <form onSubmit={handleHotelSubmit} className='hotel-form'>
        <label htmlFor="hotelName">Hotel Name:</label>
        <input
          type="text"
          id='hotelName'
          value={hotelName}
          onChange={(e) => setHotelName(e.target.value)}
          required
        />

        <label htmlFor="hotelImage">Hotel Image:</label>
        <input
          type="file"
          id='hotelImage'
          onChange={(e) => setHotelImage(e.target.files[0])}
          required
        />

        <button type='submit' className='btn'>Add Hotel</button>
      </form>

      <h2 className='section-title'>Hotel List</h2>
      <ul className='hotel-list'>
        {hotels.map((hotel, index) => (
          <li key={index} className='hotel-card'>
            <img
              src={`http://localhost:8000/uploads/${hotel.hotelImage}`}
              alt={hotel.hotelName}
              className='hotel-img'
            />
            <div className='card-content'>
              <h3>{hotel.hotelName}</h3>
              <button className='btn delete-btn' onClick={() => handleDeleteHotel(hotel._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Admin;
