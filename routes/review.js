const express = require("express");
const router = express.Router({mergeParams: true });
const wrapAsync = require("../views/listings/utils/wrapAsync.js");
const ExpressError = require("../views/listings/utils/ExpressError.js"); 
const { reviewSchema } = require("../schema.js");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");


//Post review
router.post("/", 
    isLoggedIn,
    validateReview,
    wrapAsync(reviewController.createReview));
//Delete review route
router.delete(
    "/:reviewId",
     isLoggedIn,
     isReviewAuthor,
    wrapAsync(reviewController.destroyReview)
);
module.exports = router;