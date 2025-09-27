const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://ilanmd8861:gF1y255Nk78qp2HS@cluster0.cemmd5o.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
        });
        console.log('MongoDB connected!');
    } catch (err) {
        console.error(err.message);

    }
};

module.exports = connectDB;

// atlas username : ilanmd8861
// atlas password : gF1y255Nk78qp2HS
// connection string ↓
// mongodb+srv://ilanmd8861:gF1y255Nk78qp2HS@cluster0.cemmd5o.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
