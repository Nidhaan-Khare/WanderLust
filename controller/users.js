const User= require("../models/user.js"); // User model



module.exports.signup_post = async (req,res)=>{
    try{
        let {username,email,password}=req.body;
        const newUser= new User({email,username});
        const registeredUser=await User.register(newUser,password);
        // console.log(registeredUser);
        req.login(registeredUser,(err)=>{
            if(err){
                return next(err);
            }
            req.flash("success" , "Welcome to Wanderlust");
            res.redirect("/listings");
        })
    }catch(err){
        req.flash("error",err.message);
        res.redirect("/signup");
    }
};

module.exports.login_post = async(req,res)=>{
    req.flash("success", "Welcome to Wanderlust! you are logged in!");
    res.redirect(res.locals.redirectUrl);
};

module.exports.logout = (req,res,next)=>{ // logout opration is handled by passport.
    req.logOut((err)=>{
        if(err){
           return next();
        }
        req.flash("success","you are logged out!");
        res.redirect("/listings");
    });
};