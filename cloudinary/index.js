// File: cloudinary/index.js
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET
});
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: async (req, file) => {
        
        // CASE 1: Agar file "Store Paper" (Library) se aa rahi hai
        if (file.fieldname === 'paperImage') {
            return {
                folder: 'CollegeProject',
                allowed_formats: ['png', 'jpg', 'jpeg'], // Yaha sirf Images allow hain
                resource_type: 'image',
            };
        }

        // CASE 2: Agar file "Notes" se aa rahi hai (PDF allow karein)
        if (file.fieldname === 'notePdf') {
            return {
                folder: 'CollegeProject',
                // Notes ke liye hum Raw use karte hain taaki PDF corrupt na ho
                resource_type: 'raw', 
            };
        }
        
        // Default fallback
        return {
            folder: 'CollegeProject',
            allowed_formats: ['png', 'jpg', 'jpeg'],
            resource_type: 'image',
        };
    },
});
module.exports = {
    cloudinary,
    storage
}