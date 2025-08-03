const express=require("express");
const router=express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
// const {listingSchema , reviewSchema}=require("../schema.js");
// const ExpressError = require("../utils/ExpressError.js");
// const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing}= require("../middleware.js");
const multer  = require('multer');
const { storage } = require("../cloudConfig.js");
// const upload = multer({ dest: 'uploads/' });
const upload = multer({ storage:storage });

const listingController = require('../controller/listings.js');

// const validateListing=(req,res,next)=>{
//     // let result=listingSchema.validate(req.body);
//     // console.log(result);
//     let { error }=listingSchema.validate(req.body);
//     console.log("error");
//     console.log(error);
//     if(error){
//         let errMsg = error.details.map((el)=>el.message).join(",");
//         // throw new ExpressError(402,error+"!!"); // identifier
//         throw new ExpressError(402,errMsg+"!!!!"); // identifier
//     }else{
//         next(); // if no error then continue.
//     }
// };


// router.route("/")
//     .get(wrapAsync(listingController.index))
//     // .post(isLoggedIn , upload.single("listing[image]"),validateListing, wrapAsync(listingController.create));
//     .post(upload.single("listing[image]"),(req,res)=>{
//         // console.log(req.file);
//         console.log(req.body);
//         res.send("req.body");
//         // res.send(req.file);
//     });

router.route("/")
    .get(wrapAsync(listingController.index))
    .post(isLoggedIn, upload.single('listing[image]'), validateListing, wrapAsync(listingController.create)); 
    // .post(upload.single('listing[image]'), (req,res)=>{
    //     res.send(req.file);
    //     console.log(req.body);
    //     console.log(req.file);
    // });

// index route
// router.get("/", wrapAsync(listingController.index));

// Create new listing route
router.get("/new",isLoggedIn,listingController.new);
// router.get("/show",);

// Show route
router.route("/:id")
    .get(wrapAsync(listingController.show))
    .put(isLoggedIn,isOwner,upload.single('listing[image]'), validateListing, wrapAsync(listingController.update))
    .delete(isLoggedIn,isOwner,wrapAsync(listingController.delete));

// create route
// router.post("/",isLoggedIn,validateListing, wrapAsync(listingController.create)); 

// router.post("/", async (req, res, next) => {
//     try{
//         // let {title,description,image,price,country,location}=req.body; // method 1
//         // let list = req.body;
//         let list = req.body.listing;
//         // console.log(list);
//         let listttt=new Listing(list);// instance of model "Listing"
//         await listttt.save();
//          // console.log(listttt);
//         res.redirect("/listings");
//     }catch(err){ 
//         next(err);
//     }
// });

//edit route
router.get("/:id/edit", isLoggedIn,  isOwner, wrapAsync(listingController.edit));

// update route
// router.put("/:id",isLoggedIn,isOwner,validateListing,wrapAsync(listingController.update));

// delete route
// router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingController.delete));

module.exports =router;