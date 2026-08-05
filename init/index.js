require("dotenv").config();
const mongoose = require("mongoose");

const initData = require("./data.js");
const Listing = require("../models/listing.js");
main()
.then(()=>{
    console.log("connected to DB");
})
.catch((err)=>{
    console.log(err);
});
async function main(){
    await mongoose.connect( process.env.ATLASDB_URL);
}
const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) =>({...obj, owner:"6a01f39e9fd78760f16e7400"}));
    await Listing.insertMany(initData.data);
    console.log("data was initalized");
};
initDB();