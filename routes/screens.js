const express = require('express');
const router = express.Router();
const Screen = require('../models/screen');
const Paper = require('../models/paper');
const wrapAsync = require('../utils/wrapAsync');
const slugify = require('slugify');
const { cloudinary } = require('../cloudinary');
const{isLoggedIn}= require('../middleware.js');

// Home Page: Display all screens (Dashboard)
// Home Page: Display screens with Pagination
router.get('/', wrapAsync(async (req, res) => {
    
    // 1. FILTER LOGIC (Same as before)
    const { course, semester, year } = req.query;
    const filter = {};
    if (course) filter.course = course;
    if (semester) filter.semester = semester;
    if (year) filter.year = year;

    // 2. PAGINATION LOGIC (New)
    // Page number URL se lenge (default = 1)
    const page = parseInt(req.query.page) || 1; 
    const limit = 12; // Ek page par kitne papers dikhane hain (e.g., 12)
    const startIndex = (page - 1) * limit;

    // Total papers count karein taaki pata chale kitne pages banenge
    const totalScreens = await Screen.countDocuments(filter);
    const totalPages = Math.ceil(totalScreens / limit);

    // Fetch Data with Sorting
    const screens = await Screen.find(filter)
        .populate('owner')
        .sort({ _id: -1 }) 
        .skip(startIndex)
        .limit(limit);

    // 4. RENDER (Pass pagination data to frontend)
    res.render('home', { 
        screens, 
        filters: req.query, 
        currentPage: page, 
        totalPages 
    });
}));
// Display form to create a new screen (Curate Subject)
router.get('/screens/new', isLoggedIn, wrapAsync(async (req, res) => {
    
    // Filter: Sirf Current User ke papers jo 'isUsed: false' hain
    const papers = await Paper.find({ 
        owner: req.user._id, 
        isUsed: false 
    }).sort({ _id: -1 }) // Newest First
    .limit(6);
    // Note: Yaha hum limit nahi lagayenge taaki user purane unused papers bhi select kar sake
    
    res.render('newScreen', { papers });
}));

// Create a new screen
router.post('/screens', isLoggedIn, wrapAsync(async (req, res) => {
    try {
    // Now includes course, semester, and year from the form
    const { screenName, papers, course, semester, year, examType } = req.body;
    const newScreen = new Screen({ screenName, papers, course, semester, year, examType });
    
    // Auto-generate a more descriptive slug
    const descriptiveSlug = `${course}-${semester}sem-${year}-${examType}-${screenName}`;
    newScreen.slug = slugify(descriptiveSlug, { lower: true, strict: true });
    // console.log(req.user);
    newScreen.owner=req.user._id;
    await newScreen.save();
  req.flash("success",  "New Paper Added Successfully!");
    res.redirect('/pyq');
    
    } catch (e) {
        // 3. DUPLICATE ERROR HANDLING
        if (e.code === 11000) {
            // Agar slug same nikla (matlab paper already exist karta hai)
            req.flash("error", "Already added! This Subject with same Course, Year, and Exam Type already exists.");
            return res.redirect('/pyq/screens/new');
        }
        // Koi aur error ho to
        req.flash("error", e.message);
        res.redirect('/pyq/screens/new');
    }
}));

// === ROUTE TO SHOW THE EDIT FORM (GET) ===
router.get('/screens/:id/edit', isLoggedIn, wrapAsync(async (req, res) => {
    const { id } = req.params;
    const screen = await Screen.findById(id);
    if (!screen) {
        // Handle case where screen is not found
        return res.redirect('/pyq');
    }
    const allPapers = await Paper.find({});
    res.render('editScreen', { screen, allPapers });
}));

// === ROUTE TO PROCESS THE UPDATE (PUT) ===
router.put('/screens/:id', wrapAsync(async (req, res) => {
    const { id } = req.params;
    // If user unchecks all papers, req.body.papers will be undefined.
    // So we set it to an empty array to clear the associations.
    if (!req.body.papers) {
        req.body.papers = [];
    }
    const updatedScreen = await Screen.findByIdAndUpdate(id, req.body, { runValidators: true, new: true });
    req.flash("success", "Details Updated Successfully!");
    res.redirect('/pyq');
}));

// Display a specific screen with its papers
router.get('/screens/:slug', wrapAsync(async (req, res) => {
    const { slug } = req.params;
    const screen = await Screen.findOne({ slug }).populate('papers');
    if (!screen) {
        return res.status(404).send('Screen not found');
    }
    res.render('showScreen', { screen });
}));

// === NEW DELETE ROUTE START ===
router.delete('/screens/:id',isLoggedIn,  wrapAsync(async (req, res) => {
    const { id } = req.params;
    
    const screen = await Screen.findById(id);

    if (screen.papers && screen.papers.length) {
        const papersToDelete = await Paper.find({ _id: { $in: screen.papers } });
        for (const paper of papersToDelete) {
            await cloudinary.uploader.destroy(paper.filename);
        }
        // Then, delete all those paper records from the database in one go
        await Paper.deleteMany({ _id: { $in: screen.papers } });
    }
    await Screen.findByIdAndDelete(id);
    req.flash("error", "Paper Deleted Successfully!");
    res.redirect('/pyq');
}));



module.exports = router;