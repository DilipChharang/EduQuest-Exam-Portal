const express = require('express');
const router = express.Router();
const multer = require('multer');
const { storage } = require('../cloudinary'); // We will create this file next
const upload = multer({ storage });
const Paper = require('../models/paper');
const wrapAsync = require('../utils/wrapAsync');
const { isLoggedIn } = require('../middleware');

// Cloudinary Configuration
const cloudinary = require('cloudinary').v2;
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET
});

// GET: Display Recent Library (Limit to 4)
router.get('/', isLoggedIn, wrapAsync(async (req, res) => {
    const papers = await Paper.find({ 
        owner: req.user._id, 
        isUsed: false 
    })
    .sort({ _id: -1 }) // Newest First
    .limit(6);        // Sirf 4 dikhao (Baaki hide rahenge)
    
    res.render('papers/storage', { papers });
}));

// Route to handle the file upload
// POST Route to handle the file upload
router.post('/', isLoggedIn, upload.single('paperImage'), wrapAsync(async (req, res) => {
    
    // 1. Naya object banayein
    const newPaper = new Paper({
        url: req.file.path,
        filename: req.file.filename,
    });

    // 2. Owner set karein (Bahut Zaroori)
    newPaper.owner = req.user._id;
    
    // 3. Explicitly isUsed false set karein (Safety ke liye)
    newPaper.isUsed = false;

    // 4. Save karein
    await newPaper.save();

    res.redirect('/papers');
}));

module.exports = router;