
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
price.style.fontSize = "22px";
price.style.fontWeight = "900";
price.style.color = "#08752b";
price.style.backgroundColor = "#e5f7e9";
price.style.padding = "12px";
price.style.borderRadius = "8px";
price.style.display = "block";
price.style.margin = "15px 0";
      price.textContent = "Price: Rs. " + crop.price + " per KG";

        const quantity = document.createElement("p");
        quantity.textContent = "Available Quantity: " + crop.quantity + " KG";

        const location = document.createElement("p");
        location.textContent = "Location: " + crop.location;

if (crop.image) {
    const cropPhoto = document.createElement("img");

    cropPhoto.src = crop.image;
    cropPhoto.alt = crop.name;

    cropPhoto.style.width = "150px";
    cropPhoto.style.height = "120px";
    cropPhoto.style.objectFit = "cover";
    cropPhoto.style.borderRadius = "10px";

    card.appendChild(cropPhoto);
}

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

// Preview uploaded vegetable image
const cropImageInput = document.getElementById("cropImage");
const cropImagePreview = document.getElementById("cropImagePreview");

cropImageInput.addEventListener("change", function() {
    const file = this.files[0];

    if (file) {
        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            this.value = "";
            return;
        }

        if (file.size > 1.5 * 1024 * 1024) {
            alert("Please select an image smaller than 1.5 MB.");
            this.value = "";
            return;
        }

        cropImagePreview.src = URL.createObjectURL(file);
        cropImagePreview.style.display = "block";
    } else {
        cropImagePreview.style.display = "none";
    }
});


// Add a new crop with vegetable image
cropForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const file = cropImageInput.files[0];

    function saveCrop(imageData) {

        const farmerDetails = JSON.parse(localStorage.getItem("farmerDetails")) || {};

        const crop = {
            name: document.getElementById("cropName").value,
            price: document.getElementById("cropPrice").value,
            quantity: document.getElementById("cropQuantity").value,
            location: document.getElementById("cropLocation").value,
            farmerName: farmerDetails.name || "Local Farmer",
            farmerMobile: farmerDetails.mobile || "8391057253",
            image: imageData
        };

        crops.push(crop);

        localStorage.setItem("farmCrops", JSON.stringify(crops));

        displayCrops();

        alert("Crop added successfully!");

        cropForm.reset();
        cropImagePreview.style.display = "none";
        cropImagePreview.src = "";
    }

    if (file) {
        if (!file.type.startsWith("image/") || file.size > 1.5 * 1024 * 1024) {
            alert("Please select a valid image smaller than 1.5 MB.");
            return;
        }

        const reader = new FileReader();

        reader.onload = function() {
            saveCrop(reader.result);
        };

        reader.onerror = function() {
            alert("Unable to read the image. Please try again.");
        };

        reader.readAsDataURL(file);

    } else {
        saveCrop("");
    }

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
    tomato: "images/tomato.jpeg",
    onion: "images/onion.jpeg",
    potato: "images/potato.jpeg"
};

const imagePath = crop.image || cropImages[(crop.name || "").toLowerCase()] || "images/tomato.png";
        card.innerHTML = `
        <img src="${imagePath}" alt="${crop.name}"
     style="width:100%; height:160px; object-fit:cover; border-radius:10px;">
    <h3>🌾 ${crop.name}</h3>
   <p>Price: ₹${crop.price} per KG</p>
    <p>Available Quantity: ${crop.quantity} KG</p>
    <p>Location: ${crop.location}</p>
    <p>Farmer: ${crop.farmerName || "Local Farmer"}</p>
    <p>Contact: ${crop.farmerMobile || "Not provided"}</p>
<button class="requestCropBtn" data-crop="${crop.name}">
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

document.addEventListener("click", function(event) {

    const button = event.target.closest(".requestCropBtn");

    if (!button) return;

    const customerDashboard = document.getElementById("customerDashboard");
    const orderContainer = document.getElementById("orderForm");
    const orderCropName = document.getElementById("orderCropName");

    customerDashboard.hidden = false;
    orderContainer.hidden = false;

    orderCropName.value = button.dataset.crop;

    orderContainer.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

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

    const requestedCropName = document.getElementById("orderCropName").value;

const requestedCrop = crops.find(function(crop) {
    return crop.name.toLowerCase() === requestedCropName.toLowerCase();
});

const order = {
    cropName: requestedCropName,
    quantity: document.getElementById("orderQuantity").value,
    customer: JSON.parse(localStorage.getItem("customerDetails"))?.name || "Customer",
    image: requestedCrop ? requestedCrop.image || "" : ""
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
    ${order.image ? `<img src="${order.image}" alt="${order.cropName}" style="width:120px; height:100px; object-fit:cover; border-radius:10px;">` : ""}
    <h4>🌾 ${order.cropName}</h4>
    <p>Customer: ${order.customer}</p>
    <p>Quantity: ${order.quantity} KG</p>
`;

orderList.appendChild(orderCard);
    });
}

displayFarmerOrders();

 


// BROWSE MARKETPLACE BUTTON
const browseMarketplaceBtn = document.getElementById("browseMarketplaceBtn");

if (browseMarketplaceBtn) {
    browseMarketplaceBtn.addEventListener("click", function() {
        const marketplace = document.getElementById("marketplace");

        if (marketplace) {
            marketplace.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
}

// LOGIN BUTTON
document.addEventListener("DOMContentLoaded", function() {
    const loginBtn = document.getElementById("loginBtn");

    if (loginBtn) {
        loginBtn.addEventListener("click", function() {
            const usersSection = document.getElementById("users");

            if (usersSection) {
                usersSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    }
});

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

console.log("FarmConnect JavaScript loaded successfully!");
const savedCrops =
JSON.parse(localStorage.getItem("farmCrops")) || [];