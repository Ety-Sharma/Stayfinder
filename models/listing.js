const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");
const listingSchema = new Schema({
    title: {
        type:String,
        required:true,

    },
    description: {
        type:String,

    },
    image: {
       url:String,
       __filename:String,
    //    filename:{
    //     type:String,
    //     default:"listingimage",
    //    },
       
    //    url:{
    //     type:String,
    //     default:"https://unsplash.com/photos/a-cup-of-coffee-sitting-on-top-of-a-bed-next-to-a-window-M43h7IwSPcI",
    //     set: (v) =>
    //         v==""?"https://unsplash.com/photos/a-cup-of-coffee-sitting-on-top-of-a-bed-next-to-a-window-M43h7IwSPcI":v,
    //    },
    },
    price:Number,
    location:String,
    country:String,
    reviews: [
     {
        type: Schema.Types.ObjectId,
        ref: "Review",
     },
    ],
    owner: {
        type : Schema.Types.ObjectId,
        ref: "User",
    } ,
    
    
});
listingSchema.post("findOneAndDelete", async (listing) => {
    if(listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
});
const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;