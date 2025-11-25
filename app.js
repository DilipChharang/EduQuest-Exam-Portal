// Load environment variables if not in production
if (process.env.NODE_ENV !== "production") {
    require('dotenv').config();
}

const express = require('express');
const app = express();
const path = require('path');
const session = require("express-session");
const MongoStore = require('connect-mongo');
const flash = require('connect-flash');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const ejs = require('ejs');
const passport = require("passport");
const LocalStrategy= require("passport-local");
const User= require("./models/user.js");
const userRoutes = require('./routes/user');
// Routes
const screenRoutes = require('./routes/screens');
const paperRoutes = require('./routes/papers');
const notesRoutes = require('./routes/notes');
const reportRoutes = require('./routes/reports');
//isRpqlePT7oEyB1F
// Connect to MongoDB
const dbUrl = process.env.MONGO_URL || 'mongodb+srv://chharangdilip386_db_user:isRpqlePT7oEyB1F@cluster0.0t2qvf5.mongodb.net/college?retryWrites=true&w=majority&appName=Cluster0';
mongoose.connect(dbUrl)
    .then(() => console.log("DATABASE CONNECTED!"))
    .catch(err => console.log("DB CONNECTION ERROR:", err));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

//session create in mongoose atlas
const store= MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: process.env.SESSION_SECRET,
    },
    touchAfter: 24*3600,
});

store.on("error", ()=>{
    console.log("ERROR in MONGO SESSION STORE", err);
});

//session use 
const sessionoption= {
    store,
    secret:process.env.SESSION_SECRET,
    resave : false,
    saveUninitialized : true,
    cookie: {
        expires: Date.now()+ 7*24*60*60*1000, // milisecondes 
        maxAge: 7*24*60*60*1000,
        httpOnly: true,
    }
}

app.use(session(sessionoption)); //create a session
app.use(flash()); // flash

//passport  hashing=> pbkdf2 (hashing algorithm used)
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
// middleware for flash success
app.use((req,res,next)=>{
    res.locals.success= req.flash("success");
    res.locals.error= req.flash("error");
    res.locals.currUser= req.user;
    next();
})

// chage "/"-> "/pyq" automatically
app.get('/', (req, res) => {
    res.redirect('/pyq');
});

// Use Routes
app.use('/pyq', screenRoutes);
app.use('/', userRoutes); // Use the user routes
app.use('/papers', paperRoutes);
app.use('/notes', notesRoutes);
app.use('/report', reportRoutes);

// Calculator Page Route
app.get('/calculator', (req, res) => {
    res.render('calculator');
});

// Simple Error Handler
app.use((err, req, res, next) => {
    const { statusCode = 500, message = "Something went wrong!" } = err;
    res.status(statusCode).send(message);
});

// app.js ke end mein
const port = process.env.PORT || 3000; // Render ka port lega, nahi to 3000
app.listen(port, () => {
    console.log(`Serving on port ${port}`);
});