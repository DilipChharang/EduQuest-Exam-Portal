const express = require('express');
const router = express.Router();
const Note = require('../models/note');
const wrapAsync = require('../utils/wrapAsync');
const { isLoggedIn } = require('../middleware');
const multer = require('multer');
const { storage, cloudinary } = require('../cloudinary');
const upload = multer({ storage });

// 1. NOTES DASHBOARD (With Pagination & New Filters)
router.get('/', wrapAsync(async (req, res) => {
    
    // A. FILTER LOGIC (Ab Category bhi filter hogi)
    const { course, semester, year, category } = req.query;
    const filter = {}; 
    
    if (course) filter.course = course;
    if (semester) filter.semester = semester;
    if (year) filter.year = year;
    if (category) filter.category = category; // New Filter

    // B. PAGINATION LOGIC (9 Notes Per Page)
    const page = parseInt(req.query.page) || 1; 
    const limit = 9; 
    const startIndex = (page - 1) * limit;

    const totalNotes = await Note.countDocuments(filter); 
    const totalPages = Math.ceil(totalNotes / limit); 

    // C. FETCH DATA (Filter + Pagination)
    const notes = await Note.find(filter)
        .populate('owner')
        .skip(startIndex)
        .limit(limit);

    // D. RENDER
    res.render('notes/index', { 
        notes, 
        filters: req.query, 
        isNotePage: true, 
        currentPage: page,
        totalPages 
    });
}));

// 2. FORM TO ADD NEW NOTE
router.get('/new', isLoggedIn, (req, res) => {
    res.render('notes/new', { isNotePage: true });
});

// 3. POST ROUTE (Save Note with New Fields)
router.post('/', isLoggedIn, upload.single('notePdf'), wrapAsync(async (req, res) => {
    // subject aur category bhi receive kar rahe hain
    const { title, subject, category, course, semester, year } = req.body;
    
    const newNote = new Note({
        title,
        subject,   // New
        category,  // New
        course,
        semester,
        year,
        pdfUrl: req.file.path,
        pdfPublicId: req.file.filename
    });
    
    newNote.owner = req.user._id;
    await newNote.save();

    req.flash("success", "Study Material Added Successfully!");
    res.redirect('/notes');
}));

// 4. DELETE NOTE
router.delete('/:id', isLoggedIn, wrapAsync(async (req, res) => {
    const { id } = req.params;
    const note = await Note.findById(id);

    if (note.pdfPublicId) {
        await cloudinary.uploader.destroy(note.pdfPublicId);
    }
    
    await Note.findByIdAndDelete(id);
    
    req.flash("error", "Note Deleted Successfully!");
    res.redirect('/notes');
}));

// 7. TOGGLE BOOKMARK (Save/Unsave)
router.post('/:id/bookmark', isLoggedIn, wrapAsync(async (req, res) => {
    const { id } = req.params;
    const user = await User.findById(req.user._id);

    // Check agar pehle se bookmarked hai
    if (user.bookmarks.includes(id)) {
        // Agar hai, to HATA DO (Unsave)
        await User.findByIdAndUpdate(req.user._id, { $pull: { bookmarks: id } });
        req.flash("success", "Removed from bookmarks");
    } else {
        // Agar nahi hai, to JOD DO (Save)
        await User.findByIdAndUpdate(req.user._id, { $push: { bookmarks: id } });
        req.flash("success", "Saved to bookmarks");
    }

    res.redirect('back'); // Wahi page par raho
}));

module.exports = router;