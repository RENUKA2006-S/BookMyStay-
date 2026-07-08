const express = require("express");

const router = express.Router({ mergeParams: true });

const reviewController = require("../controllers/reviews");

const wrapAsync = require("../utils/wrapAsync");

const {
    isLoggedIn,
    validateReview,
    isReviewAuthor,
} = require("../middleware");

// CREATE REVIEW

router.post(
    "/",
    isLoggedIn,
    validateReview,
    wrapAsync(reviewController.createReview)
);

// DELETE REVIEW

router.delete(
    "/:reviewId",
    isLoggedIn,
    isReviewAuthor,
    wrapAsync(reviewController.destroyReview)
);

module.exports = router;