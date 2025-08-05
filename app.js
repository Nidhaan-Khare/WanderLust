if(process.env.NODE_ENV !== "production") {
    require('dotenv').config();
}

// require('dotenv').config();
// console.log(process.env.SECRET) ;

const express=require("express");
const app=express();
const mongoose=require("mongoose");
const Listing = require("./models/listing.js");
const path=require("path");
const methodOverride = require('method-override');
const ejsMate= require('ejs-mate');
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
// const { required } = require("joi");
const {listingSchema , reviewSchema}=require("./schema.js");
const Review = require("./models/review.js");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const MongoStore = require('connect-mongo');// to store session related info on monga Atlas
const flash= require("connect-flash");
const passport = require('passport');
const LocalStrategy = require("passport-local");
const User = require('./models/user.js');

const listingsRouter= require("./routes/listing.js");
const reviewsRouter= require("./routes/review.js");
const userRouter= require("./routes/user.js");

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname,"/public")));
app.use(cookieParser("secretcode"));// "secretcode" is a identifier (authenticator detector).
// app.use(session({ secret: "mysupersecretstring"}) );



// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const dbURL = process.env.Atlas_URL;

main()
     .then((res)=>{
          console.log("connected to DB");
     }).catch((err)=>{
          console.log(err);
     });

async function main() {
    // await mongoose.connect(MONGO_URL); 
    await mongoose.connect(dbURL); 
};

const store = MongoStore.create({
    mongoUrl: dbURL,
    crypto: { // inscryption
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600, // seconds
});

store.on("error", () => {
    console.log("ERROR IN MONGO SESSION STORE", err);
});

let sessionOptions={
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie:{
        expires: Date.now()+7*24*60*60*1000,
        maxAge: 7*24*60*60*1000,
        httpOnly: true, // security purpose
    },
};

app.use(session(sessionOptions));

// app.get("/",(req,res)=>{
//     console.dir(req.cookies); // not possible to directly parse cookie from "req" so it shows undefined for that to happen we use cookie-parser -> npm.
//     res.send("hii, i am root");
// });

app.get("/search",(req,res)=>{
    console.dir(req.cookies); // not possible to directly parse cookie from "req" so it shows undefined for that to happen we use cookie-parser -> npm.
    // res.send("hii, i am root");
    // console.log("URL:", req.url);
    // console.log("Full req.query:", req.query);
    // console.log("q param:", req.query.q);
    // const query = req.query.q;
    // console.log(query);
    res.send("Listing does not Exist!!");
});

app.use(session(sessionOptions)); // connect.sid
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error"); // ye jaati huyi req me store karaya tha hamne.
    // console.log(res.locals.success);
    // console.log(res.locals.error);
    res.locals.currUser=req.user; // ye jaati huyi req me store karaya tha passport ne.
    next();
});

app.get("/demouser", async(req,res)=>{ // using "pbkdf2" hashing algorithm. 
    let fakeUser={
        email: "nidhaan@gmail.com",
        username: "NIDHAAN_KHARE" // user defined username.
    };
    let registeredUser= await User.register(fakeUser, "nidhaan@1234");// (user,password). it automatically checks whether the username is unique or not.
    res.send(registeredUser);
});

app.use("/listings", listingsRouter); // here listings is a callback.
app.use("/listings/:id/reviews", reviewsRouter); // here reviews is a callback.
app.use("/",userRouter);

const port=8080;

app.listen(port,()=>{
    console.log("server is listening on port 8080");
});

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

// app.get("/getcookie",(req,res)=>{ // console > application > cookies
//     res.cookie("nidhaan","good boy"); // (key,value)
//     res.cookie("angela","bad girl");  // (key,value)
//     res.cookie("country","india", {signed:true}); // this do not allow to temper the cookie from browser.
//     res.send("my first cookie"); // this cookie will reflect to all other pages in there "req.cookie".
// });

app.get("/verify",(req,res)=>{
    // console.log(req.cookies); // print only unsigned cookies.
    console.log(req.signedCookies); // print only signed cookies.now temper this from browser :->
    res.send("cookies verified"); // { country: false } or {}
});

app.get("/great",(req,res)=>{// add (name,nid) in console > application > cookies
    let {name="'default name'"}=req.cookies;
    res.send(`hi, ${name}`);
});

app.get("/testListing", wrapAsync(async (req, res) => {
  let sampleListing = new Listing({
    title: "My New Villa",
    description: "By the beach",
    price: 1200,
    location: "Calangute, Goa",
    country: "India",
   });
  await sampleListing.save();
  console.log("sample was saved");
  res.send("successful testing");
}));

// app.all("*",(req,res,next)=>{ // not allowed in express 15.
//     res.send("nidhaan");
//     next(new ExpressError(404, "Page Not Found!!"))
// });

app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found!!!"));
});

app.use((err,req,res,next)=>{
    let {statusCode=500,message="something went wrong"}=err;
    // res.status(statusCode).send(message);
    // res.render("listings/error.ejs",{message});
    res.status(statusCode).render("listings/error.ejs",{err});
    // res.render("listings/error.ejs");
    // res.status(statusCode)
    // res.send("something went wrong!");
});

// sudo brew services start mongodb/brew/mongodb-community@7.0
// mongosh