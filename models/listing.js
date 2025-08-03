const mongoose=require("mongoose");
const Review = require("./review.js");
const Schema=mongoose.Schema;

const listingSchema =new Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    // image: {
    //     type: String,
    //     default: 
    //       "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
    //     set :(v) => v ==="" ? "https:images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGdvYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60" : v,// for-> image exists but it is null.
    // },
    image: {
        url: String,
        filename: String
    },
    // image: {
    //     // image: {
    //     //     filename: String,
    //     //     url: String
    //     //   }
          
    //     filename: String,
    //     default:"https:images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGdvYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",// for -> image does not exist.
    //     set :(v) => v ==="" ? "https:images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGdvYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60" : v,// for-> image exists but it is null.
    //     url: String
    // },
    // image:String
          //default: "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
        //   set :(v) => v ==="" ? "https:images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGdvYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60" : v,// for-> image exists but it is null.
    price: Number,
    location: String,
    country: String,
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref:"Review", 
        },
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref:"User",
    },
    // category: {
    //     type: String,
    //     enum: ["beach", "countryside", "cave", "desert", "forest", "island", "mountain", "skiing"],
    //     default: "mountain"
    // },
});

listingSchema.post("findOneAndDelete", async(listing)=>{
    console.log("deleting all reviews of listing that is being deleted");
    if(listing){
       let result=await Review.deleteMany({_id:{ $in: listing.reviews} });
       console.log(result);
    }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;

