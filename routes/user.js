const express = require('express');
const router = express.Router();
const User = require('../models/user.js');
const wrapAsync = require('../utils/wrapAsync');
const passport = require('passport');
// isLoggedIn ko comma lagakar add karein
const { saveRedirectUrl, isLoggedIn } = require('../middleware.js');

// GET route to display the signup form
router.get('/signup', (req, res) => {
    res.render('users/signup');
});

// POST route to handle the signup logic
router.post('/signup', wrapAsync(async (req, res) => {
    try {
        let { username, email, password } = req.body;

        // --- 1. USERNAME VALIDATION (Nakli Naam Roko) ---
        // Username kam se kam 4 character ka ho aur 'demo' ya 'admin' na ho
        if (username.length < 4) {
            req.flash("error", "Username must be at least 4 characters long!");
            return res.redirect('/signup');
        }
        
        const bannedNames = ['admin', 'demo', 'test', 'user', 'administrator'];
        if (bannedNames.includes(username.toLowerCase())) {
            req.flash("error", "This username is not allowed. Please use your real name.");
            return res.redirect('/signup');
        }

        
        const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        if (!emailPattern.test(email)) {
            req.flash("error", "Please enter a valid email address!");
            return res.redirect('/signup');
        }

        // --- 3. PASSWORD VALIDATION (Strong Check) ---
        if (password.length < 5) {
            req.flash("error", "Password is too weak! Use at least 5 characters.");
            return res.redirect('/signup');
        }

        // --- CREATE USER ---
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);

        req.login(registeredUser, (err) => {
            if (err) return next(err);
            req.flash("success", "Signup Successful! Welcome to EduQuest.");
            res.redirect('/pyq');
        });
        
    } catch (e) {
        req.flash("error", e.message);
        res.redirect('/signup');
    }
}));


//login
router.get("/login", (req, res) =>{
  res.render("users/login.ejs");
})
router.post('/login',
    saveRedirectUrl,
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true
    }),
    async(req, res)=>{
        // MESSAGE: Welcome Back (Green)
        req.flash("success", "Welcome back! Good to see you again.");
        const redirectUrl= res.locals.redirectUrl || "/pyq";
        res.redirect(redirectUrl);
    }
)

//logout
router.get("/logout", (req, res, next)=>{
   req.logout((err)=>{
   if(err){
    return next(err);
   }
   req.flash("success", "you are logged out!");
   res.redirect("/pyq");
   });
});


module.exports = router;