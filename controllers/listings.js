const Listing = require("../models/listing");
const maptilerClient = require("@maptiler/client");

maptilerClient.config.apiKey = process.env.MAP_TOKEN;

// ================= INDEX =================

module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listing/index", { allListings });
};

// ================= NEW FORM =================

module.exports.renderNewForm = (req, res) => {
    res.render("listing/new");
};

// ================= CREATE =================

module.exports.createListing = async (req, res) => {
    try {
        console.log("========== CREATE LISTING ==========");

        console.log("Body:");
        console.log(req.body);

        console.log("File:");
        console.log(req.file);

        // Geocode location
        const response = await maptilerClient.geocoding.forward(
            `${req.body.listing.location}, ${req.body.listing.country}`,
            {
                limit: 1,
            }
        );

        console.log("========== GEOCODING RESPONSE ==========");
        console.dir(response, { depth: null });

        if (!response.features || response.features.length === 0) {
            req.flash("error", "Location not found!");
            return res.redirect("/listings/new");
        }

        const newListing = new Listing(req.body.listing);

        // Save geometry
        newListing.geometry = {
            type: "Point",
            coordinates: response.features[0].geometry.coordinates,
        };

        console.log("Geometry:");
        console.log(newListing.geometry);

        // Save image
        newListing.image = {
            url: req.file.path,
            filename: req.file.filename,
        };

        // Save owner
        newListing.owner = req.user._id;

        console.log("========== BEFORE SAVE ==========");
        console.dir(newListing, { depth: null });

        await newListing.save();

        console.log("========== SAVED SUCCESSFULLY ==========");
        console.dir(newListing, { depth: null });

        req.flash("success", "New Listing Created Successfully!");

        res.redirect(`/listings/${newListing._id}`);

    } catch (err) {
        console.error("========== CREATE ERROR ==========");
        console.error(err);

        req.flash("error", err.message);

        res.redirect("/listings/new");
    }
};

// ================= SHOW =================

module.exports.showListing = async (req, res) => {

    const { id } = req.params;

    const listing = await Listing.findById(id)
        .populate("owner")
        .populate({
            path: "reviews",
            populate: {
                path: "author",
            },
        });

    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    

    res.render("listing/show", {
        listing,
        mapToken: process.env.MAP_TOKEN,
    });
};

// ================= EDIT =================

module.exports.renderEditForm = async (req, res) => {

    const { id } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    res.render("listing/edit", { listing });
};

// ================= UPDATE =================

module.exports.updateListing = async (req, res) => {

    const { id } = req.params;

    let listing = await Listing.findByIdAndUpdate(
        id,
        { ...req.body.listing },
        { new: true }
    );

    if (req.file) {
        listing.image = {
            url: req.file.path,
            filename: req.file.filename,
        };

        await listing.save();
    }

    req.flash("success", "Listing Updated Successfully!");

    res.redirect(`/listings/${id}`);
};

// ================= DELETE =================

module.exports.destroyListing = async (req, res) => {

    const { id } = req.params;

    await Listing.findByIdAndDelete(id);

    req.flash("success", "Listing Deleted Successfully!");

    res.redirect("/listings");
};
module.exports.searchListings = async (req, res) => {
    const search = req.query.q;

    const allListings = await Listing.find({
        $or: [
            { title: { $regex: search, $options: "i" } },
            { location: { $regex: search, $options: "i" } },
            { country: { $regex: search, $options: "i" } }
        ]
    });

    res.render("listing/index", { allListings });
};
module.exports.filterCategory = async (req, res) => {

    const { category } = req.params;

    const allListings = await Listing.find({ category });

    res.render("listing/index", { allListings });
};

module.exports.showWishlist = async (req, res) => {
    const listings = await Listing.find({
        likedBy: req.user._id,
    });

    res.render("listing/wishlist", { listings });
};
module.exports.toggleWishlist = async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    const userId = req.user._id;

    // Check if already liked
    const alreadyLiked = listing.likedBy.some((user) =>
        user.equals(userId)
    );

    if (alreadyLiked) {
        // Remove from wishlist
        listing.likedBy.pull(userId);
        req.flash("success", "Removed from Wishlist");
    } else {
        // Add to wishlist
        listing.likedBy.push(userId);
        req.flash("success", "Added to Wishlist");
    }

    await listing.save();

    res.redirect("back");
};