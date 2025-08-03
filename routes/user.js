const express=require("express");
const router=express.Router();
const User = require('../models/user.js');
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const{ saveRedirectUrl } = require('../middleware.js');

const userController = require('../controller/users.js');

router.get("/signup",(req,res)=>{
    res.render("users/signup.ejs");
});

router.post("/signup",wrapAsync(userController.signup_post));

router.get("/login",(req,res)=>{
    res.render("users/login.ejs");
});

// passport.authenticate() is a middleware that is automatically user to check whether the input user already exist in our db or not. If not found in db then storesit in our db.
// if passport.authenticate() does not work properly then it will not execute the next async function.
router.post("/login",saveRedirectUrl,passport.authenticate('local', { failureRedirect: '/login', failureFlash:true}), userController.login_post);

router.get("/logout",userController.logout);

module.exports =router;