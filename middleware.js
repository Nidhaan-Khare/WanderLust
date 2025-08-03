// const user = require("./models/user");
const Listing= require("./models/listing.js"); // listing model
const Review= require("./models/review.js"); // review model
const {listingSchema , reviewSchema}=require("./schema.js");
const ExpressError = require("./utils/ExpressError.js");

module.exports.isLoggedIn = (req, res, next)=>{
    // console.log(req.user);
    // console.log(req.path,"....",req.originalUrl);
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","You must be logged in to create listing!");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }else{
        res.locals.redirectUrl = "/listings";
    }
    // console.log(req.session.redirectUrl);
    // console.log(res.locals.redirectUrl);
    next();
};

module.exports.isOwner=async(req,res,next)=>{
    let {id} = req.params;
    let listing=await Listing.findById(id);
    if(!listing.owner._id.equals(res.locals.currUser._id)){
        req.flash("error","You are not the owner of this listing!");
        return res.redirect(`/listings/${id}`);
    }next();
};

module.exports.validateListing=(req,res,next)=>{// to validate new listing at server end (if request is sent using hopscotch). 
    let { error }=listingSchema.validate(req.body);
    // console.log("error");
    console.log(error);
    if(error){
        let errMsg = error.details.map((el)=>el.message).join(",");
        throw new ExpressError(402,errMsg+"!!!!"); // identifier
        // throw new ExpressError(402,error);
    }else{
        next(); // if no error then continue.
    }
};

module.exports.validateReview=(req,res,next)=>{// to validate new review at server end (if request is sent using hopscotch). 
    let { error }=reviewSchema.validate(req.body);
    // console.log("error");
    // console.log(error);
    if(error){
        let errMsg = error.details.map((el)=>el.message).join(",");
        throw new ExpressError(402,errMsg+"!!!!"); // identifier
        // throw new ExpressError(402,error);
    }else{
        next(); // if no error then continue.
    }
};

module.exports.isReviewAuthor=async(req,res,next)=>{
    let {id,reviewId} = req.params;
    let review=await Review.findById(reviewId);
    if(!review.author._id.equals(res.locals.currUser._id)){
        req.flash("error","You are not the author of this review!");
        return res.redirect(`/listings/${id}`);
    }next();
};