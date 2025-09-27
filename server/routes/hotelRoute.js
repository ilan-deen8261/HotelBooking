// routes/hotels.js
const express = require('express');
const multer = require('multer')
const path = require('path')

const router = express.Router();
const {
    getAllHotel,
    addHotel,
    deleteHotel,
    getAllHotels
} = require('../controllers/HotelController')

// set up multer for file uploads
const storage = multer.diskStorage({
    destination: path.join(__dirname, '..', 'uploads'),
    filename: (req, file, cb) => {
        cb(null, `${file.filename}-${Date.now()}${path.extname(file.originalname)}`
        );
    }
});
// 
// 
// 

// 

const upload = multer({
    storage,
    limits: { fileSize: 10000000 },

    fileFilter: (req, file, cb) => {
        checkFileType(file, cb)
    },
});

function checkFileType(file, cb) {
    const filetypes = /jpeg|jpg|png/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (mimetype && extname) {
        return cb(null, true)
    } else {
        cb('Error, images only')
    }
}

router.get('/', getAllHotels);
router.post('/', upload.single('hotelImage'), addHotel);
router.delete('/:id', deleteHotel)
module.exports = router;

