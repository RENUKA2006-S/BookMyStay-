const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const review = require("./review");

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },

    description: String,

    image: {
        filename: String,
        url: String,
    },

    price: Number,

    location: String,

    country: String,

    // ⭐ Add Category Field
    category: {
        type: String,
        enum: [
            "Beach",
            "Mountain",
            "Camping",
            "Farm",
            "City",
            "Castle",
            "Island",
            "Arctic"
        ],
        default: "City",
    },

    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },

    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        },
    ],

    geometry: {
        type: {
            type: String,
            enum: ["Point"],
            required: true,
        },
        coordinates: {
            type: [Number],
            required: true,
        },
    },
    likedBy: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    }],
});

// Delete associated reviews when listing is deleted
listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await review.deleteMany({
            _id: {
                $in: listing.reviews,
            },
        });
    }
});

module.exports = mongoose.model("Listing", listingSchema);