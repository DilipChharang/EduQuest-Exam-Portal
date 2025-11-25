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
        const newUser = new User({ email, username });

        const registeredUser = await User.register(newUser, password);
       // console.log(registeredUser);

        req.login(registeredUser, (err)=>{
            if(err){
                return next(err);
            }
        // MESSAGE: Signup Successful (Green)
        req.flash("success", "Signup Successful! Welcome to PYQ Portal.");
        res.redirect('/pyq'); // Redirect to the home page after successful signup
        })
        
    } catch (e) {
        // MESSAGE: Already Exist (Red)
        req.flash("error", "User already registered with this email/username!");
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