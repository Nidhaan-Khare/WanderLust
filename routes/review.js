const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
// const {reviewSchema}=require("../schema.js");
// const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { validateReview,isLoggedIn,isReviewAuthor }= require("../middleware.js");

const reviewController = require('../controller/reviews.js');

// const validateReview=(req,res,next)=>{
//     // let result=listingSchema.validate(req.body);
//     // console.log(result);
//     let { error }=reviewSchema.validate(req.body);
//     // console.log("error");
//     // console.log(error);
//     if(error){
//         let errMsg = error.details.map((el)=>el.message).join(",");
//         // throw new ExpressError(402,error+"!!"); // identifier
//         throw new ExpressError(402,errMsg+"!!"); // identifier
//     }else{
//         next(); // if no error then continue.
//     }
// };

// review route
router.post("/",isLoggedIn, validateReview, wrapAsync(reviewController.create));

// delete review route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.delete));

module.exports =router;