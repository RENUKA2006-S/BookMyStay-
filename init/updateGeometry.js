require("dotenv").config();

const mongoose = require("mongoose");
const Listing = require("../models/listing");
const maptilerClient = require("@maptiler/client");

// Connect MapTiler
maptilerClient.config.apiKey = process.env.MAP_TOKEN;

async function updateGeometry() {
    try {
        // Connect MongoDB
        await mongoose.connect("mongodb://127.0.0.1:27017/TestDB");
        console.log("✅ MongoDB Connected");

        // Get all listings
        const listings = await Listing.find({});

        console.log(`Found ${listings.length} listings\n`);

        for (let listing of listings) {

            // Skip listings that already have geometry
            if (
                listing.geometry &&
                listing.geometry.coordinates &&
                listing.geometry.coordinates.length === 2
            ) {
                console.log(`✔ Already exists: ${listing.title}`);
                continue;
            }

            console.log(`Updating: ${listing.title}`);

            const response = await maptilerClient.geocoding.forward(
                `${listing.location}, ${listing.country}`,
                { limit: 1 }
            );

            if (response.features.length > 0) {

                listing.geometry = response.features[0].geometry;

                await listing.save();

                console.log(`✅ Updated: ${listing.title}`);
            } else {

                console.log(`❌ Location not found: ${listing.title}`);
            }
        }

        console.log("\n🎉 All listings updated successfully!");

        mongoose.connection.close();

    } catch (err) {
        console.log(err);
    }
}

updateGeometry();