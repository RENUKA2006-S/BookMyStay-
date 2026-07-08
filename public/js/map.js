
if (
    document.getElementById("map") &&
    typeof mapToken !== "undefined" &&
    typeof coordinates !== "undefined"
) {
    // Your map code here


console.log("NEW MAP.JS LOADED");

const sdk = window.maptilersdk;

console.log("SDK:", sdk);
console.log("Coordinates:", coordinates);

sdk.config.apiKey = mapToken;

const map = new sdk.Map({
    container: "map",
    style: sdk.MapStyle.STREETS,
    center: coordinates,
    zoom: 12,
});

new sdk.Marker()
    .setLngLat(coordinates)
    .setPopup(
        new sdk.Popup().setHTML(`
            <h5>${listingTitle}</h5>
            <p>${listingLocation}</p>
        `)
    )
    .addTo(map);

console.log("DONE");
}