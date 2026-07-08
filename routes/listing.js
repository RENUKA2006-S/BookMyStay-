const express = require("express");
const router = express.Router();

const multer = require("multer");
const { storage } = require("../cloudConfig");
const upload = multer({ storage });

const wrapAsync = require("../utils/wrapAsync");
const listingController = require("../controllers/listings");

const {
    isLoggedIn,
    isOwner,
    validateListing,
} = require("../middleware");

// ================= INDEX & CREATE =================

router.route("/")
    .get(wrapAsync(listingController.index))
    .post(
        isLoggedIn,
        upload.single("listing[image]"),
        validateListing,
        wrapAsync(listingController.createListing)
    );

// ================= NEW =================

router.get(
    "/new",
    isLoggedIn,
    listingController.renderNewForm
);

// ================= SEARCH =================

router.get(
    "/search",
    wrapAsync(listingController.searchListings)
);
// Wishlist
router.get(
    "/wishlist",
    (req, res, next) => {
        console.log("✅ Wishlist route hit");
        next();
    },
    isLoggedIn,
    wrapAsync(listingController.showWishlist)
);
// ================= CATEGORY =================

router.get(
    "/category/:category",
    wrapAsync(listingController.filterCategory)
);
// ================= TOGGLE WISHLIST =================

router.post(
    "/:id/wishlist",
    isLoggedIn,
    wrapAsync(listingController.toggleWishlist)
);

// ================= EDIT =================

router.get(
    "/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.renderEditForm)
);

// ================= SHOW =================

router.get(
    "/:id",
    wrapAsync(listingController.showListing)
);

// ================= UPDATE =================

router.put(
    "/:id",
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.updateListing)
);

// ================= DELETE =================

router.delete(
    "/:id",
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.destroyListing)
);


module.exports = router;