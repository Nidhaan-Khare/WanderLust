const Listing= require("../models/listing.js"); // listing model


module.exports.index = async (req,res)=>{
    const allListings =await Listing.find({}).populate("owner");
    res.render("listings/index.ejs",{allListings});
};

module.exports.new = (req, res) => { // isLoggedIn is a middle created by us.
    // res.send("hii");
    // let listing = await Listing.findById(id);
    // console.log(req.user);
    // if(!req.isAuthenticated()){
    //     req.flash("error","You must be logged in to create listing!");
    //     return res.redirect("/login");
    // }

    // else
    res.render("listings/new.ejs");
};

module.exports.show = async (req, res) => {
    let {id}=req.params;
    // let listing = await Listing.findById(id).populate("reviews").populate("owner");
    const listing= await Listing.findById(id).populate({path:"reviews",populate:{path: "author",},}).populate("owner");
    // console.log(listing);
    if(!listing){
        req.flash("error","Listing you are requesting does not exist !!");
        res.redirect("/listings");
    }else{
        // console.log(listing);
        res.render("listings/show.ejs", { listing });
    }
};

module.exports.create = async (req, res, next) => {
    // if(!req.body.listing){
    //     throw new ExpressError(420,"Send valid data for listing");// use hopscotch
    // }// select -> urlencoded.

    // let result=listingSchema.validate(req.body);  ->  "validateListing" function is created.
    // console.log(result);
    // console.log(result.error.details[0].message);
    // if(result.error){
    //     // throw new ExpressError(401,result.error);
    //     throw new ExpressError(401,result.error.details[0].message);
    // }

    // let {title,description,image,price,country,location}=req.body; // method 1
    // let list = req.body;
    let list = req.body.listing;
    let url=req.file.path;
    let filename=req.file.filename;
    // console.log(list);
    let listttt=new Listing(list);// instance of model "Listing"
    // if(!listttt.description){
    //     throw new ExpressError(421,"Description is missing");// use hopscotch
    // }
    // if(!listttt.title){
    //     throw new ExpressError(421,"Title is missing");// use hopscotch
    // }
    // if(!listttt.location){
    //     throw new ExpressError(421,"Location is missing");// use hopscotch
    // }
    // if(!listttt.country){
    //     throw new ExpressError(421,"Country is missing");// use hopscotch
    // }
    // if(!listttt.price){
    //     throw new ExpressError(421,"Price is missing");// use hopscotch
    // }

    // so many if statements so we use "joi" for our schema validation.
    // console.log(req.user);
    listttt.owner = req.user._id;// stored by passport
    listttt.image={url , filename};
    await listttt.save();
     // console.log(listttt);
    req.flash("success","New Listing Created !!"); // (key,value)
    res.redirect("/listings");
};

module.exports.edit = edit=async(req,res)=>{
    let {id}=req.params;
    let list=await Listing.findById(id);
    // if(!list){
    //     req.flash("error","list you are looking for does not exist");
    //     res.redirect("/listings");
    // }
    if(!list){
        req.flash("error","Listing you are requesting does not exist !!");
        res.redirect("/listings");
    }else{
        // console.log(list);
        // res.send("found");
        let originalImageUrl= list.image.url;
        originalImageUrl = originalImageUrl.replace("/upload", "/upload/h_250,w_400"); // to scale down the image size in edit page
        res.render("listings/edit.ejs",{list,originalImageUrl });
    }
};

module.exports.update = async (req,res)=>{
    // if(!req.body.listing){      ->     "validateListing" function is created.
    //     throw new ExpressError(459,"Send valid data for listing !!");// use hopscotch
    // }  // select -> urlencoded.
    let {id}=req.params;
    let list = await Listing.findByIdAndUpdate(id,{...req.body.listing});
    
    if(typeof req.file !== "undefined"){
        let url=req.file.path;
        let filename=req.file.filename;
        list.image={url , filename};
        await list.save();
    }
    req.flash("success","Listing updated !!"); // (key,value)
    res.redirect(`/listings/${id}`);
};

module.exports.delete = async(req,res)=>{
    let {id}=req.params;
    let deleted_list=await Listing.findByIdAndDelete(id);
    console.log(deleted_list);
    req.flash("success","Listing deleted!!"); // (key,value)
    res.redirect("/listings");
}