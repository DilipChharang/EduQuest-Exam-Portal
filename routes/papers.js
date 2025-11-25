const express = require('express');
const router = express.Router();
const multer = require('multer');
const { storage } = require('../cloudinary'); // We will create this file next
const upload = multer({ storage });
const Paper = require('../models/paper');
const wrapAsync = require('../utils/wrapAsync');

// Cloudinary Configuration
const cloudinary = require('cloudinary').v2;
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET
});

// Route to display all papers and the upload form
router.get('/', wrapAsync(async (req, res) => {
    const papers = await Paper.find({});
    res.render('papers/storage', { papers });
}));

// Route to handle the file upload
router.post('/', upload.single('paperImage'), wrapAsync(async (req, res) => {
    const newPaper = new Paper({
        url: req.file.path,
        filename: req.file.filename
    });
    await newPaper.save();
    res.redirect('/papers');
}));

module.exports = router;