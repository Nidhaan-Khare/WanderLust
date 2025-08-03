const mongoose=require("mongoose");
const initData = require("./data.js");// array of objects
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
     await mongoose.connect(MONGO_URL); 
};

main()
     .then((res)=>{
          console.log("connected to DB");
     }).catch((err)=>{
          console.log(err);
     });

const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({...obj, owner: '688aee1ae39ce525f4a82c6e'}));
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

initDB();
