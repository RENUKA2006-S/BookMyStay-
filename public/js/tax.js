const taxSwitch = document.getElementById("taxSwitch");

if (taxSwitch) {

    taxSwitch.addEventListener("change", () => {

        const prices = document.querySelectorAll(".tax-price");

        prices.forEach((priceSpan) => {

            const originalPrice = Number(priceSpan.dataset.price);

            if (taxSwitch.checked) {

                const total = Math.round(originalPrice * 1.18);

                priceSpan.style.display = "inline";

                priceSpan.innerHTML =
                    ` (₹${total.toLocaleString("en-IN")} incl. GST)`;

            } else {

                priceSpan.style.display = "none";

            }

        });

    });

}