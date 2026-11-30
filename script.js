
// Get the Farmer and Customer buttons
const farmerBtn = document.getElementById("farmerBtn");
const customerBtn = document.getElementById("customerBtn");

// Get both registration forms
const farmerForm = document.getElementById("farmerForm");
const customerForm = document.getElementById("customerForm");

// When Farmer button is clicked

farmerBtn.addEventListener("click", function () {

    farmerForm.hidden = false;
    customerForm.hidden = true;

    const dashboard = document.getElementById("farmerDashboard");

    dashboard.hidden = false;

    dashboard.scrollIntoView({ behavior: "smooth" });

});


// When Customer button is clicked
customerBtn.addEventListener("click", function () {
    customerForm.hidden = false;
    farmerForm.hidden = true;

    customerForm.scrollIntoView({ behavior: "smooth" });
});

// Farmer registration submission
document.getElementById("farmerRegister").addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Farmer registration submitted successfully!");
});

// Customer registration submission
document.getElementById("customerRegister").addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Customer registration submitted successfully!");
});

// Save Farmer Registration
document.getElementById("farmerRegister").addEventListener("submit", function (event) {
    event.preventDefault();

    const inputs = this.querySelectorAll("input");

    const farmer = {
        name: inputs[0].value,
        mobile: inputs[1].value,
        location: inputs[2].value
    };

    localStorage.setItem("farmerDetails", JSON.stringify(farmer));

    alert("Farmer registered successfully!");

    this.reset();
});

// Save Customer Registration
document.getElementById("customerRegister").addEventListener("submit", function (event) {
    event.preventDefault();

    const inputs = this.querySelectorAll("input");

    const customer = {
        name: inputs[0].value,
        mobile: inputs[1].value,
        location: inputs[2].value
    };

    localStorage.setItem("customerDetails", JSON.stringify(customer));
    document.getElementById("profileName").textContent =
    "Name: " + customer.name;

document.getElementById("profileMobile").textContent =
    "Mobile: " + customer.mobile;

document.getElementById("profileLocation").textContent =
    "Location: " + customer.location;
    document.getElementById("customerWelcome").textContent =
    "Welcome, " + customer.name + "! 👋";

    alert("Customer registered successfully!");
    document.getElementById("customerForm").hidden = true;

document.getElementById("customerDashboard").hidden = false;

document.getElementById("customerDashboard").scrollIntoView({ behavior: "smooth" });

    this.reset();
});


// FARMER DASHBOARD - ADD CROPS

// Get the crop form
const cropForm = document.getElementById("cropForm");

// Get the crop display area
const farmerCropList = document.getElementById("farmerCropList");

// Load previously saved crops
let crops = JSON.parse(localStorage.getItem("farmCrops")) || [];

// Function to display crops
function displayCrops() {

    farmerCropList.innerHTML = "";

    crops.forEach(function (crop) {

        const card = document.createElement("div");

        card.style.background = "white";
        card.style.padding = "20px";
        card.style.margin = "15px";
        card.style.borderRadius = "10px";

        const heading = document.createElement("h3");
        heading.textContent = "🌾 " + crop.name;

        const price = document.createElement("p");
        price.textContent = "Price: ₹" + crop.price + " per KG";

        const quantity = document.createElement("p");
        quantity.textContent = "Available Quantity: " + crop.quantity + " KG";

        const location = document.createElement("p");
        location.textContent = "Location: " + crop.location;

        card.appendChild(heading);
        card.appendChild(price);
        card.appendChild(quantity);
        card.appendChild(location);
        // Create Delete button
const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete Crop";

deleteButton.addEventListener("click", function () {
    const cropIndex = crops.indexOf(crop);
    crops.splice(cropIndex, 1);

    localStorage.setItem("farmCrops", JSON.stringify(crops));

    displayCrops();
});

card.appendChild(deleteButton);

        farmerCropList.appendChild(card);
    });
}

// Add a new crop
cropForm.addEventListener("submit", function(event) {

    event.preventDefault();

   const farmerDetails = JSON.parse(localStorage.getItem("farmerDetails")) || {};

const crop = {
    name: document.getElementById("cropName").value,
    price: document.getElementById("cropPrice").value,
    quantity: document.getElementById("cropQuantity").value,
    location: document.getElementById("cropLocation").value,
    farmerName: farmerDetails.name || "Local Farmer",
    farmerMobile: farmerDetails.mobile || "8391057253"
};

    crops.push(crop);

    localStorage.setItem("farmCrops", JSON.stringify(crops));

    displayCrops();

    alert("Crop added successfully!");

    cropForm.reset();

});

// Display saved crops when the page loads
displayCrops();

// CUSTOMER MARKETPLACE - DISPLAY FARMER CROPS

const cropList = document.getElementById("cropList");

function displayMarketplaceCrops() {
    const savedCrops = JSON.parse(localStorage.getItem("farmCrops")) || [];

    const searchText = document.getElementById("cropSearch").value.toLowerCase();

    const filteredCrops = savedCrops.filter(function(crop) {
        return crop.name.toLowerCase().includes(searchText);
    });

    cropList.innerHTML = "";

    if (filteredCrops.length === 0) {
        cropList.innerHTML = "<p>No matching crops found.</p>";
        return;
    }

    filteredCrops.forEach(function(crop) {
        const card = document.createElement("div");

        card.style.background = "white";
        card.style.padding = "20px";
        card.style.margin = "15px";
        card.style.borderRadius = "10px";
const cropImages = {
    tomato: "images/tomato.png",
    onion: "images/onion.jpeg",
    potato: "images/potato.jpeg"
};

const imagePath = cropImages[(crop.name || "").toLowerCase()] || "images/tomato.png";
        card.innerHTML = `
        <img src="${imagePath}" alt="${crop.name}"
     style="width:100%; height:160px; object-fit:cover; border-radius:10px;">
    <h3>🌾 ${crop.name}</h3>
    <p>Price: ₹${crop.price} per KG</p>
    <p>Available Quantity: ${crop.quantity} KG</p>
    <p>Location: ${crop.location}</p>
    <p>Farmer: ${crop.farmerName || "Local Farmer"}</p>
    <p>Contact: ${crop.farmerMobile || "Not provided"}</p>
    <button onclick="
    document.getElementById('orderForm').hidden = false;
    document.getElementById('orderCropName').value = '${crop.name}';
    document.getElementById('orderForm').scrollIntoView({behavior:'smooth'});
">
    Request Crop
</button>
<button onclick="window.open('https://wa.me/91${crop.farmerMobile}', '_blank')">
    Contact Farmer on WhatsApp
</button>
`;

        cropList.appendChild(card);
    });
}


displayMarketplaceCrops();
document.getElementById("cropSearch").addEventListener("input", function() {
    displayMarketplaceCrops();
});
document.getElementById("customerLogout").addEventListener("click", function() {
    document.getElementById("customerDashboard").hidden = true;
    document.getElementById("customerForm").hidden = false;

    alert("You have logged out successfully!");
});

document.getElementById("cropOrderForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const order = {
        cropName: document.getElementById("orderCropName").value,
        quantity: document.getElementById("orderQuantity").value,
        customer: JSON.parse(localStorage.getItem("customerDetails"))?.name || "Customer"
    };

    let orders = JSON.parse(localStorage.getItem("cropOrders")) || [];

    orders.push(order);

    localStorage.setItem("cropOrders", JSON.stringify(orders));

    alert("Crop request submitted successfully!");

    this.reset();
    document.getElementById("orderForm").hidden = true;
});

function displayFarmerOrders() {
    const orderList = document.getElementById("orderList");

    const orders = JSON.parse(localStorage.getItem("cropOrders")) || [];

    orderList.innerHTML = "";

    if (orders.length === 0) {
        orderList.innerHTML = "<p>No customer requests yet.</p>";
        return;
    }

    orders.forEach(function(order) {
        const orderCard = document.createElement("div");

        orderCard.innerHTML = `
            <h4>🌾 ${order.cropName}</h4>
            <p>Customer: ${order.customer}</p>
            <p>Quantity: ${order.quantity} KG</p>
        `;

        orderList.appendChild(orderCard);
    });
}

displayFarmerOrders();

 // BROWSE MARKETPLACE BUTTON
document.addEventListener("click", function(event) {

    if (event.target.closest("#browseMarketplaceBtn")) {

        const marketplace = document.getElementById("marketplace");

       
// BROWSE MARKETPLACE BUTTON
document.addEventListener("click", function(event) {
    if (event.target.closest("#browseMarketplaceBtn")) {
        const marketplace = document.getElementById("marketplace");

        if (marketplace) {
            marketplace.scrollIntoView({
                behavior: "smooth"
            });
        }
    }
});

// LOGIN BUTTON
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
    loginBtn.addEventListener("click", function() {
        document.getElementById("farmerBtn").hidden = false;
        document.getElementById("customerBtn").hidden = false;
    });
}

console.log("FarmConnect JavaScript loaded successfully!");


        window.scrollTo({
            top: position,
            behavior: "smooth"
        });

    }

});

// LOGIN BUTTON
document.getElementById("loginBtn").addEventListener("click", function() {

    document.getElementById("farmerBtn").hidden = false;
    document.getElementById("customerBtn").hidden = false;

    document.getElementById("farmerBtn").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

// BROWSE MARKETPLACE BUTTON
document.addEventListener("click", function(event) {
    if (event.target.closest("#browseMarketplaceBtn")) {
        const marketplace = document.getElementById("marketplace");

        if (marketplace) {
            const position = marketplace.getBoundingClientRect().top + window.scrollY - 100;

            window.scrollTo({
                top: position,
                behavior: "smooth"
            });
        }
    }
});

// LOGIN BUTTON
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
    loginBtn.addEventListener("click", function() {
        document.getElementById("farmerBtn").hidden = false;
        document.getElementById("customerBtn").hidden = false;

        document.getElementById("farmerBtn").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}

console.log("FarmConnect JavaScript loaded successfully!");

// EXPLORE CROPS BUTTON
const exploreBtn = document.getElementById("exploreBtn");

if (exploreBtn) {
    exploreBtn.addEventListener("click", function() {
        const marketplace = document.getElementById("marketplace");

        if (marketplace) {
            marketplace.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
}
document.getElementById("exploreBtn").onclick = function () {
    document.getElementById("marketplace").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
};