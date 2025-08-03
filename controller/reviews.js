const Listing= require("../models/listing.js"); // listing model
const Review= require("../models/review.js"); // review model


module.exports.create = async (req,res)=>{
    // console.log("req.params.id");
    // console.log(req.params.id);
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();

    // console.log("new review saved");
    // res.send("new review saved");
    req.flash("success","New Review Added !!"); // (key,value)
    res.redirect(`/listings/${listing._id}`); 

    // const { rating, comment } = req.body.review; // << important!
    // console.log('Rating:', rating);
    // console.log('Comment:', comment);
    // console.log(newReview);
    // console.log(listing);
};

module.exports.delete = async(req,res)=>{
    let { id,reviewId }=req.params;

    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success","Review Deleted!!"); // (key,value)
    res.redirect(`/listings/${id}`);
};