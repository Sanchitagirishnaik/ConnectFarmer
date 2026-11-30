/* =========================================================
   FARMCONNECT E-COMMERCE ENGINE (100% FRONTEND / LOCALSTORAGE)
   ========================================================= */

const ORDER_STAGES = [
  "Order Placed",
  "Packed at Farm",
  "Out for Delivery",
  "Delivered"
];

let customUploadedImageData = null;

// Smart keyword -> image mapper for all crops, vegetables, fruits, grains & spices
function detectCropImage(name, selectedImg) {
  if (selectedImg && selectedImg !== "auto") return selectedImg;
  const n = (name || "").toLowerCase();

  // Vegetables
  if (n.includes("tomato")) return "images/tomato.svg";
  if (n.includes("onion") || n.includes("pyaz")) return "images/onion.svg";
  if (n.includes("potato") || n.includes("aloo")) return "images/potato.svg";
  if (n.includes("carrot") || n.includes("gajar")) return "images/carrot.svg";
  if (n.includes("brinjal") || n.includes("eggplant") || n.includes("baingan")) return "images/brinjal.svg";
  if (n.includes("okra") || n.includes("lady finger") || n.includes("bhindi")) return "images/okra.svg";
  if (n.includes("cauliflower") || n.includes("gobi")) return "images/cauliflower.svg";
  if (n.includes("cabbage") || n.includes("patta")) return "images/cabbage.svg";
  if (n.includes("spinach") || n.includes("palak") || n.includes("leaf") || n.includes("greens") || n.includes("methi")) return "images/spinach.svg";
  if (n.includes("capsicum") || n.includes("pepper") || n.includes("shimla")) return "images/capsicum.svg";
  if (n.includes("cucumber") || n.includes("kheera")) return "images/cucumber.svg";
  if (n.includes("pumpkin") || n.includes("kaddu") || n.includes("gourd")) return "images/pumpkin.svg";

  // Fruits
  if (n.includes("mango") || n.includes("alphonso") || n.includes("aam")) return "images/mango.svg";
  if (n.includes("banana") || n.includes("kela")) return "images/banana.svg";
  if (n.includes("apple") || n.includes("seb")) return "images/apple.svg";
  if (n.includes("grape") || n.includes("angoor")) return "images/grapes.svg";
  if (n.includes("watermelon") || n.includes("melon") || n.includes("tarbooz")) return "images/watermelon.svg";
  if (n.includes("papaya") || n.includes("papita")) return "images/papaya.svg";
  if (n.includes("coconut") || n.includes("nariyal")) return "images/coconut.svg";

  // Grains & Pulses
  if (n.includes("rice") || n.includes("paddy") || n.includes("basmati") || n.includes("chawal")) return "images/rice.svg";
  if (n.includes("wheat") || n.includes("gehu") || n.includes("atta")) return "images/wheat.svg";
  if (n.includes("dal") || n.includes("pulse") || n.includes("lentil") || n.includes("moong") || n.includes("toor") || n.includes("gram")) return "images/pulses.svg";
  if (n.includes("corn") || n.includes("maize") || n.includes("bhutta")) return "images/corn.svg";

  // Spices & Herbs
  if (n.includes("chilli") || n.includes("chili") || n.includes("mirch")) return "images/chilli.svg";
  if (n.includes("turmeric") || n.includes("haldi") || n.includes("ginger") || n.includes("adrak")) return "images/turmeric.svg";
  if (n.includes("coriander") || n.includes("dhania") || n.includes("mint") || n.includes("pudina")) return "images/coriander.svg";

  return "images/tomato.svg";
}

// 1. INITIAL SEED DATA (Pre-loaded with 12 diverse crops & vegetables)
function seedDefaultData() {
  if (!localStorage.getItem("fc_users")) {
    const defaultUsers = [
      {
        id: "U-FARM-1",
        role: "farmer",
        name: "Ramesh Naik",
        mobile: "9876543210",
        location: "Karwar, Karnataka",
        farmName: "Green Valley Organic Farm",
        password: "123"
      },
      {
        id: "U-CUST-1",
        role: "customer",
        name: "Ananya Rao",
        mobile: "9123456780",
        location: "MG Road, Karwar",
        password: "123"
      }
    ];
    localStorage.setItem("fc_users", JSON.stringify(defaultUsers));
  }

  if (!localStorage.getItem("fc_crops")) {
    const defaultCrops = [
      {
        id: "CROP-101",
        name: "Organic Red Tomatoes",
        category: "Vegetables",
        price: 30,
        quantity: 120,
        image: "images/tomato.svg",
        desc: "Vine-ripened, chemical-free farm tomatoes harvested today.",
        farmerId: "U-FARM-1",
        farmerName: "Ramesh Naik",
        farmerMobile: "9876543210",
        location: "Karwar, Karnataka"
      },
      {
        id: "CROP-102",
        name: "Fresh Nasik Red Onions",
        category: "Vegetables",
        price: 35,
        quantity: 200,
        image: "images/onion.svg",
        desc: "Crisp, sun-cured red onions directly from harvest.",
        farmerId: "U-FARM-1",
        farmerName: "Ramesh Naik",
        farmerMobile: "9876543210",
        location: "Karwar, Karnataka"
      },
      {
        id: "CROP-103",
        name: "Farm Fresh Potatoes",
        category: "Vegetables",
        price: 28,
        quantity: 150,
        image: "images/potato.svg",
        desc: "Clean, graded soil-fresh potatoes ideal for daily cooking.",
        farmerId: "U-FARM-1",
        farmerName: "Ramesh Naik",
        farmerMobile: "9876543210",
        location: "Karwar, Karnataka"
      },
      {
        id: "CROP-104",
        name: "Sweet Ooty Carrots",
        category: "Vegetables",
        price: 45,
        quantity: 80,
        image: "images/carrot.svg",
        desc: "Crunchy, bright orange carrots packed with natural sweetness.",
        farmerId: "U-FARM-1",
        farmerName: "Ramesh Naik",
        farmerMobile: "9876543210",
        location: "Karwar, Karnataka"
      },
      {
        id: "CROP-105",
        name: "Tender Purple Brinjal",
        category: "Vegetables",
        price: 32,
        quantity: 95,
        image: "images/brinjal.svg",
        desc: "Glossy, seedless farm brinjals picked early morning.",
        farmerId: "U-FARM-1",
        farmerName: "Ramesh Naik",
        farmerMobile: "9876543210",
        location: "Karwar, Karnataka"
      },
      {
        id: "CROP-106",
        name: "Fresh Lady Finger (Bhindi)",
        category: "Vegetables",
        price: 38,
        quantity: 70,
        image: "images/okra.svg",
        desc: "Soft, snap-fresh green okra grown without synthetic sprays.",
        farmerId: "U-FARM-1",
        farmerName: "Ramesh Naik",
        farmerMobile: "9876543210",
        location: "Karwar, Karnataka"
      },
      {
        id: "CROP-107",
        name: "Alphonso Mangoes (Hapus)",
        category: "Fruits",
        price: 140,
        quantity: 60,
        image: "images/mango.svg",
        desc: "Naturally tree-ripened coastal Alphonso mangoes.",
        farmerId: "U-FARM-1",
        farmerName: "Ramesh Naik",
        farmerMobile: "9876543210",
        location: "Karwar, Karnataka"
      },
      {
        id: "CROP-108",
        name: "Yelakki Farm Bananas",
        category: "Fruits",
        price: 55,
        quantity: 110,
        image: "images/banana.svg",
        desc: "Sweet, aromatic small bananas harvested fresh from orchard.",
        farmerId: "U-FARM-1",
        farmerName: "Ramesh Naik",
        farmerMobile: "9876543210",
        location: "Karwar, Karnataka"
      },
      {
        id: "CROP-109",
        name: "Coastal Tender Coconuts",
        category: "Fruits",
        price: 40,
        quantity: 180,
        image: "images/coconut.svg",
        desc: "Freshly plucked coastal coconuts rich in sweet water & malai.",
        farmerId: "U-FARM-1",
        farmerName: "Ramesh Naik",
        farmerMobile: "9876543210",
        location: "Karwar, Karnataka"
      },
      {
        id: "CROP-110",
        name: "Unpolished Sona Masoori Rice",
        category: "Grains & Pulses",
        price: 62,
        quantity: 300,
        image: "images/rice.svg",
        desc: "Aromatic, single-origin paddy milled directly at the farm.",
        farmerId: "U-FARM-1",
        farmerName: "Ramesh Naik",
        farmerMobile: "9876543210",
        location: "Karwar, Karnataka"
      },
      {
        id: "CROP-111",
        name: "Organic Toor Dal",
        category: "Grains & Pulses",
        price: 125,
        quantity: 140,
        image: "images/pulses.svg",
        desc: "Unpolished, protein-rich farm pigeon peas.",
        farmerId: "U-FARM-1",
        farmerName: "Ramesh Naik",
        farmerMobile: "9876543210",
        location: "Karwar, Karnataka"
      },
      {
        id: "CROP-112",
        name: "Spicy Green & Red Chillies",
        category: "Spices & Herbs",
        price: 48,
        quantity: 65,
        image: "images/chilli.svg",
        desc: "Hand-picked fiery farm chillies for everyday tadka & pickles.",
        farmerId: "U-FARM-1",
        farmerName: "Ramesh Naik",
        farmerMobile: "9876543210",
        location: "Karwar, Karnataka"
      }
    ];
    localStorage.setItem("fc_crops", JSON.stringify(defaultCrops));
  }

  if (!localStorage.getItem("fc_orders")) {
    const sampleOrders = [
      {
        orderId: "FC-1001",
        customerId: "U-CUST-1",
        customerName: "Ananya Rao",
        customerMobile: "9123456780",
        address: "House #14, MG Road, Karwar",
        paymentMethod: "UPI on Delivery (GPay / PhonePe)",
        status: "Out for Delivery",
        date: new Date().toLocaleDateString("en-IN"),
        items: [
          { cropId: "CROP-101", name: "Organic Red Tomatoes", qty: 3, price: 30, farmerId: "U-FARM-1", farmerName: "Ramesh Naik" },
          { cropId: "CROP-107", name: "Alphonso Mangoes (Hapus)", qty: 2, price: 140, farmerId: "U-FARM-1", farmerName: "Ramesh Naik" }
        ],
        deliveryFee: 20,
        grandTotal: 390
      }
    ];
    localStorage.setItem("fc_orders", JSON.stringify(sampleOrders));
  }
}

// Helpers for Storage
const getUsers = () => JSON.parse(localStorage.getItem("fc_users")) || [];
const saveUsers = (users) => localStorage.setItem("fc_users", JSON.stringify(users));

const getCrops = () => JSON.parse(localStorage.getItem("fc_crops")) || [];
const saveCrops = (crops) => localStorage.setItem("fc_crops", JSON.stringify(crops));

const getOrders = () => JSON.parse(localStorage.getItem("fc_orders")) || [];
const saveOrders = (orders) => localStorage.setItem("fc_orders", JSON.stringify(orders));

const getCurrentUser = () => JSON.parse(sessionStorage.getItem("fc_session"));
const setCurrentUser = (user) => sessionStorage.setItem("fc_session", JSON.stringify(user));

let cart = JSON.parse(localStorage.getItem("fc_cart")) || [];
function saveCart() {
  localStorage.setItem("fc_cart", JSON.stringify(cart));
  updateCartBadge();
}

// Toast Banner
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.add("hidden"), 3200);
}

// 2. NAVIGATION & VIEW ROUTER
function navigateTo(viewName) {
  document.querySelectorAll(".view-section").forEach((el) => el.classList.add("hidden"));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (viewName === "marketplace") renderMarketplace();
  if (viewName === "farmer-dashboard") renderFarmerDashboard();
  if (viewName === "customer-dashboard") renderCustomerDashboard();
  if (viewName === "orders") renderTrackingPage();
}

function openRoleDashboard() {
  const user = getCurrentUser();
  if (!user) {
    openAuth("login");
    return;
  }
  if (user.role === "farmer") {
    navigateTo("farmer-dashboard");
  } else {
    navigateTo("customer-dashboard");
  }
}

function updateNavbarUI() {
  const user = getCurrentUser();
  const guestActions = document.getElementById("guestActions");
  const userActions = document.getElementById("userActions");
  const navDashboardLink = document.getElementById("navDashboardLink");
  const navOrdersLink = document.getElementById("navOrdersLink");
  const cartNavBtn = document.getElementById("cartNavBtn");
  const userPill = document.getElementById("userPill");

  if (user) {
    guestActions.classList.add("hidden");
    userActions.classList.remove("hidden");
    navDashboardLink.classList.remove("hidden");
    navOrdersLink.classList.remove("hidden");

    if (user.role === "farmer") {
      userPill.textContent = `👨‍🌾 ${user.name}`;
      navDashboardLink.textContent = "Farmer Dashboard";
      cartNavBtn.classList.add("hidden");
    } else {
      userPill.textContent = `🛒 ${user.name}`;
      navDashboardLink.textContent = "Customer Dashboard";
      cartNavBtn.classList.remove("hidden");
      updateCartBadge();
    }
  } else {
    guestActions.classList.remove("hidden");
    userActions.classList.add("hidden");
    navDashboardLink.classList.add("hidden");
    navOrdersLink.classList.add("hidden");
  }
}

// 3. AUTHENTICATION (REGISTER -> LOGIN -> ROLE DASHBOARD)
function openAuth(tab = "login", preselectRole = null) {
  navigateTo("auth");
  switchAuthTab(tab);
  if (preselectRole) {
    const radio = document.querySelector(`input[name="regRole"][value="${preselectRole}"]`);
    if (radio) {
      radio.checked = true;
      toggleRegFields();
    }
  }
}

function switchAuthTab(tab) {
  const loginBox = document.getElementById("loginBox");
  const registerBox = document.getElementById("registerBox");
  const tabLogin = document.getElementById("tabLogin");
  const tabRegister = document.getElementById("tabRegister");

  if (tab === "login") {
    loginBox.classList.remove("hidden");
    registerBox.classList.add("hidden");
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");
  } else {
    loginBox.classList.add("hidden");
    registerBox.classList.remove("hidden");
    tabLogin.classList.remove("active");
    tabRegister.classList.add("active");
  }
}

function toggleRegFields() {
  const role = document.querySelector('input[name="regRole"]:checked').value;
  const farmField = document.getElementById("farmerExtraField");
  const locLabel = document.getElementById("regLocationLabel");
  if (role === "farmer") {
    farmField.classList.remove("hidden");
    locLabel.textContent = "Village / Farm Location";
  } else {
    farmField.classList.add("hidden");
    locLabel.textContent = "Delivery City / Area";
  }
}

document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const role = document.querySelector('input[name="regRole"]:checked').value;
  const name = document.getElementById("regName").value.trim();
  const mobile = document.getElementById("regMobile").value.trim();
  const location = document.getElementById("regLocation").value.trim();
  const farmName = document.getElementById("regFarmName").value.trim();
  const password = document.getElementById("regPassword").value;

  const users = getUsers();
  if (users.some((u) => u.mobile === mobile && u.role === role)) {
    showToast(`A ${role} account with this mobile number already exists!`);
    return;
  }

  const newUser = {
    id: `U-${role.toUpperCase()}-${Date.now()}`,
    role,
    name,
    mobile,
    location,
    farmName: role === "farmer" ? (farmName || `${name}'s Farm`) : "",
    password
  };

  users.push(newUser);
  saveUsers(users);

  this.reset();
  showToast("Registration successful! Please login with your credentials.");

  switchAuthTab("login");
  document.querySelector(`input[name="loginRole"][value="${role}"]`).checked = true;
  document.getElementById("loginMobile").value = mobile;
  document.getElementById("loginPassword").focus();
});

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const role = document.querySelector('input[name="loginRole"]:checked').value;
  const mobile = document.getElementById("loginMobile").value.trim();
  const password = document.getElementById("loginPassword").value;

  const users = getUsers();
  const matchedUser = users.find(
    (u) => u.role === role && u.mobile === mobile && u.password === password
  );

  if (!matchedUser) {
    showToast("Invalid role, mobile number, or password. Please check or register.");
    return;
  }

  setCurrentUser(matchedUser);
  updateNavbarUI();
  this.reset();
  showToast(`Welcome back, ${matchedUser.name}!`);
  openRoleDashboard();
});

function fillDemoLogin(role) {
  document.querySelector(`input[name="loginRole"][value="${role}"]`).checked = true;
  document.getElementById("loginMobile").value = role === "farmer" ? "9876543210" : "9123456780";
  document.getElementById("loginPassword").value = "123";
  showToast(`Filled Demo ${role.toUpperCase()} credentials. Click Login!`);
}

function logoutUser() {
  sessionStorage.removeItem("fc_session");
  updateNavbarUI();
  showToast("Logged out successfully.");
  navigateTo("landing");
}

// 4. MARKETPLACE & ADD TO CART
function setMarketCategory(cat, btnEl) {
  document.getElementById("marketCategory").value = cat;
  document.querySelectorAll(".cat-pill").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderMarketplace();
}

function renderMarketplace() {
  const grid = document.getElementById("marketplaceGrid");
  const search = document.getElementById("marketSearch").value.toLowerCase();
  const category = document.getElementById("marketCategory").value;
  const user = getCurrentUser();

  // Sync pill active state if dropdown changed directly
  document.querySelectorAll(".cat-pill").forEach((b) => {
    const isAll = category === "all" && b.textContent.includes("All");
    const isMatch = category !== "all" && b.textContent.includes(category);
    b.classList.toggle("active", isAll || isMatch);
  });

  const crops = getCrops().filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search) ||
      c.farmerName.toLowerCase().includes(search) ||
      c.location.toLowerCase().includes(search) ||
      c.category.toLowerCase().includes(search);
    const matchesCat = category === "all" || c.category === category;
    return matchesSearch && matchesCat;
  });

  if (crops.length === 0) {
    grid.innerHTML = `<p class="muted-text">No crops found matching your filter.</p>`;
    return;
  }

  grid.innerHTML = crops
    .map(
      (crop) => `
      <div class="product-card">
        <div class="product-img-wrap">
          <img src="${crop.image}" alt="${crop.name}">
          <span class="cat-badge">${crop.category}</span>
          <span class="stock-badge">${crop.quantity} KG left</span>
        </div>
        <div class="product-body">
          <h3 class="product-title">${crop.name}</h3>
          <div class="product-price">₹${crop.price} <span>/ KG</span></div>
          <p class="product-meta">
            👨‍🌾 <strong>${crop.farmerName}</strong> (${crop.location})<br>
            ${crop.desc || "Fresh farm produce"}
          </p>
          <div class="product-actions">
            ${
              crop.quantity > 0
                ? `<div class="buy-row">
                    <input type="number" id="qty-${crop.id}" class="qty-input" value="1" min="1" max="${crop.quantity}">
                    <button class="btn btn-primary" style="flex:1" onclick="addToCart('${crop.id}')">
                      ${user && user.role === "customer" ? "Add to Cart" : "Buy Now"}
                    </button>
                  </div>`
                : `<button class="btn btn-outline" disabled>Out of Stock</button>`
            }
            <a class="wa-link" href="https://wa.me/91${crop.farmerMobile}?text=Hi%20${encodeURIComponent(
              crop.farmerName
            )},%20I%20saw%20your%20${encodeURIComponent(crop.name)}%20on%20FarmConnect!" target="_blank">
              💬 Chat with Farmer on WhatsApp
            </a>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function addToCart(cropId) {
  const user = getCurrentUser();
  if (!user) {
    showToast("Please login or register as a Customer to buy crops!");
    openAuth("login");
    return;
  }
  if (user.role === "farmer") {
    showToast("You are logged in as a Farmer. Switch to a Customer account to buy crops.");
    return;
  }

  const crops = getCrops();
  const crop = crops.find((c) => c.id === cropId);
  if (!crop) return;

  const qtyInput = document.getElementById(`qty-${cropId}`);
  const qty = Math.max(1, parseInt(qtyInput ? qtyInput.value : 1, 10));

  if (qty > crop.quantity) {
    showToast(`Only ${crop.quantity} KG available in stock!`);
    return;
  }

  const existing = cart.find((item) => item.cropId === cropId);
  if (existing) {
    if (existing.qty + qty > crop.quantity) {
      showToast(`Cannot exceed available stock (${crop.quantity} KG).`);
      return;
    }
    existing.qty += qty;
  } else {
    cart.push({
      cropId: crop.id,
      name: crop.name,
      price: crop.price,
      qty,
      farmerId: crop.farmerId,
      farmerName: crop.farmerName
    });
  }

  saveCart();
  showToast(`Added ${qty} KG of ${crop.name} to cart!`);
}

function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  if (badge) badge.textContent = totalItems;
}

function toggleCartDrawer() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  const isHidden = drawer.classList.contains("hidden");
  if (isHidden) {
    renderCartDrawer();
    drawer.classList.remove("hidden");
    overlay.classList.remove("hidden");
  } else {
    drawer.classList.add("hidden");
    overlay.classList.add("hidden");
  }
}

function renderCartDrawer() {
  const container = document.getElementById("cartItemsContainer");
  const checkoutSection = document.getElementById("checkoutSection");

  if (cart.length === 0) {
    container.innerHTML = `<p class="muted-text" style="text-align:center; margin-top:40px;">Your basket is empty. Add fresh crops from the Marketplace!</p>`;
    checkoutSection.classList.add("hidden");
    return;
  }

  checkoutSection.classList.remove("hidden");
  let subtotal = 0;

  container.innerHTML = cart
    .map((item, idx) => {
      const lineTotal = item.price * item.qty;
      subtotal += lineTotal;
      return `
        <div class="cart-row">
          <div>
            <strong>${item.name}</strong>
            <div class="muted-text">₹${item.price}/kg × ${item.qty} kg = <strong>₹${lineTotal}</strong></div>
            <small class="muted-text">Farmer: ${item.farmerName}</small>
          </div>
          <button class="btn-danger" onclick="removeFromCart(${idx})">Remove</button>
        </div>
      `;
    })
    .join("");

  document.getElementById("cartSubtotal").textContent = `₹${subtotal}`;
  document.getElementById("cartGrandTotal").textContent = `₹${subtotal + 20}`;

  const user = getCurrentUser();
  if (user && user.location && !document.getElementById("checkoutAddress").value) {
    document.getElementById("checkoutAddress").value = user.location;
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  renderCartDrawer();
  renderCustomerDashboard();
}

document.getElementById("checkoutForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user || cart.length === 0) return;

  const address = document.getElementById("checkoutAddress").value.trim();
  const paymentMethod = document.getElementById("checkoutPayment").value;

  const crops = getCrops();
  let subtotal = 0;

  cart.forEach((item) => {
    subtotal += item.price * item.qty;
    const cropRecord = crops.find((c) => c.id === item.cropId);
    if (cropRecord) {
      cropRecord.quantity = Math.max(0, cropRecord.quantity - item.qty);
    }
  });
  saveCrops(crops);

  const orders = getOrders();
  const newOrder = {
    orderId: `FC-${1001 + orders.length}`,
    customerId: user.id,
    customerName: user.name,
    customerMobile: user.mobile,
    address,
    paymentMethod,
    status: "Order Placed",
    date: new Date().toLocaleDateString("en-IN"),
    items: [...cart],
    deliveryFee: 20,
    grandTotal: subtotal + 20
  };

  orders.unshift(newOrder);
  saveOrders(orders);

  cart = [];
  saveCart();
  this.reset();
  toggleCartDrawer();
  showToast(`Order ${newOrder.orderId} placed successfully!`);
  navigateTo("orders");
});

// 5. FARMER DASHBOARD & CROP IMAGE PREVIEW
function previewAutoCropImage() {
  if (customUploadedImageData) return;
  const name = document.getElementById("cropName").value;
  const sel = document.getElementById("cropImageSelect").value;
  document.getElementById("cropFormPreviewImg").src = detectCropImage(name, sel);
}

function previewCropSelection() {
  customUploadedImageData = null;
  document.getElementById("cropCustomFile").value = "";
  const name = document.getElementById("cropName").value;
  const sel = document.getElementById("cropImageSelect").value;
  document.getElementById("cropFormPreviewImg").src = detectCropImage(name, sel);
}

function handleCustomCropUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    customUploadedImageData = e.target.result;
    document.getElementById("cropFormPreviewImg").src = customUploadedImageData;
    showToast("Custom farm photo attached!");
  };
  reader.readAsDataURL(file);
}

function renderFarmerDashboard() {
  const user = getCurrentUser();
  if (!user || user.role !== "farmer") return;

  document.getElementById("farmerDashGreeting").textContent = `Welcome, ${user.name}!`;
  document.getElementById("farmerDashMeta").textContent = `${user.farmName || "Local Farm"} • ${user.location} • 📞 ${user.mobile}`;

  const allCrops = getCrops();
  const myCrops = allCrops.filter((c) => c.farmerId === user.id);

  const allOrders = getOrders();
  const myOrders = allOrders.filter((o) => o.items.some((i) => i.farmerId === user.id));

  let totalRevenue = 0;
  myOrders.forEach((o) => {
    o.items.forEach((i) => {
      if (i.farmerId === user.id) totalRevenue += i.price * i.qty;
    });
  });

  document.getElementById("kpiFarmerCrops").textContent = myCrops.length;
  document.getElementById("kpiFarmerOrders").textContent = myOrders.length;
  document.getElementById("kpiFarmerRevenue").textContent = `₹${totalRevenue}`;

  const invList = document.getElementById("farmerInventoryList");
  if (myCrops.length === 0) {
    invList.innerHTML = `<p class="muted-text">No crops listed yet. Add your first crop on the left!</p>`;
  } else {
    invList.innerHTML = myCrops
      .map(
        (c) => `
        <div class="inv-item">
          <div class="inv-left">
            <img src="${c.image}" alt="${c.name}">
            <div>
              <strong>${c.name}</strong> <span class="muted-text">(${c.category})</span>
              <div>₹${c.price}/kg • Stock: <strong>${c.quantity} KG</strong></div>
            </div>
          </div>
          <div class="inv-actions">
            <button class="btn-sm" onclick="restockCrop('${c.id}')">+10 KG</button>
            <button class="btn-danger" onclick="deleteCrop('${c.id}')">Delete</button>
          </div>
        </div>
      `
      )
      .join("");
  }

  const ordersContainer = document.getElementById("farmerOrdersContainer");
  if (myOrders.length === 0) {
    ordersContainer.innerHTML = `<p class="muted-text">No customer orders received yet.</p>`;
  } else {
    ordersContainer.innerHTML = myOrders.map((o) => buildOrderCardHTML(o, true)).join("");
  }
}

document.getElementById("addCropForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user || user.role !== "farmer") return;

  const name = document.getElementById("cropName").value.trim();
  const category = document.getElementById("cropCategory").value;
  const price = parseFloat(document.getElementById("cropPrice").value);
  const quantity = parseInt(document.getElementById("cropQty").value, 10);
  const imageSel = document.getElementById("cropImageSelect").value;
  const desc = document.getElementById("cropDesc").value.trim();

  const finalImage = customUploadedImageData || detectCropImage(name, imageSel);

  const crops = getCrops();
  crops.unshift({
    id: `CROP-${Date.now()}`,
    name,
    category,
    price,
    quantity,
    image: finalImage,
    desc: desc || "Fresh harvest directly from farm",
    farmerId: user.id,
    farmerName: user.name,
    farmerMobile: user.mobile,
    location: user.location
  });

  saveCrops(crops);
  this.reset();
  customUploadedImageData = null;
  document.getElementById("cropFormPreviewImg").src = "images/tomato.svg";
  showToast(`${name} published to Marketplace!`);
  renderFarmerDashboard();
});

function restockCrop(cropId) {
  const crops = getCrops();
  const target = crops.find((c) => c.id === cropId);
  if (target) {
    target.quantity += 10;
    saveCrops(crops);
    renderFarmerDashboard();
    showToast(`Added +10 KG stock to ${target.name}.`);
  }
}

function deleteCrop(cropId) {
  const updated = getCrops().filter((c) => c.id !== cropId);
  saveCrops(updated);
  renderFarmerDashboard();
  showToast("Crop listing removed.");
}

function updateOrderStatus(orderId, newStatus) {
  const orders = getOrders();
  const order = orders.find((o) => o.orderId === orderId);
  if (order) {
    order.status = newStatus;
    saveOrders(orders);
    showToast(`Order ${orderId} updated to "${newStatus}"`);
    renderFarmerDashboard();
  }
}

// 6. CUSTOMER DASHBOARD & LIVE ORDER TRACKING PAGE
function renderCustomerDashboard() {
  const user = getCurrentUser();
  if (!user || user.role !== "customer") return;

  document.getElementById("custDashGreeting").textContent = `Welcome, ${user.name}!`;
  document.getElementById("custDashMeta").textContent = `📍 ${user.location} • 📞 ${user.mobile}`;

  const myOrders = getOrders().filter((o) => o.customerId === user.id);
  const totalSpent = myOrders.reduce((sum, o) => sum + o.grandTotal, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  document.getElementById("kpiCustCart").textContent = cartCount;
  document.getElementById("kpiCustOrders").textContent = myOrders.length;
  document.getElementById("kpiCustSpent").textContent = `₹${totalSpent}`;

  const container = document.getElementById("custDashboardOrders");
  if (myOrders.length === 0) {
    container.innerHTML = `<p class="muted-text">You haven't placed any orders yet. Visit the Marketplace to shop fresh crops!</p>`;
  } else {
    container.innerHTML = myOrders.slice(0, 3).map((o) => buildOrderCardHTML(o, false)).join("");
  }
}

function renderTrackingPage() {
  const user = getCurrentUser();
  const query = document.getElementById("trackOrderIdInput").value.trim().toLowerCase();
  const container = document.getElementById("trackingOrdersList");

  let orders = getOrders();
  if (user) {
    orders =
      user.role === "customer"
        ? orders.filter((o) => o.customerId === user.id)
        : orders.filter((o) => o.items.some((i) => i.farmerId === user.id));
  }

  if (query) {
    orders = orders.filter((o) => o.orderId.toLowerCase().includes(query));
  }

  if (orders.length === 0) {
    container.innerHTML = `<div class="panel-card"><p class="muted-text">No matching orders found to track.</p></div>`;
    return;
  }

  const isFarmer = user && user.role === "farmer";
  container.innerHTML = orders.map((o) => buildOrderCardHTML(o, isFarmer)).join("");
}

function buildOrderCardHTML(order, allowStatusUpdate) {
  const currentIdx = ORDER_STAGES.indexOf(order.status);

  const stepsHTML = ORDER_STAGES.map((stage, idx) => {
    let cls = "t-step";
    if (idx < currentIdx) cls += " done";
    if (idx === currentIdx) cls += " current";
    return `<div class="${cls}">${idx + 1}. ${stage}</div>`;
  }).join("");

  const itemsHTML = order.items
    .map(
      (i) => `
      <div class="order-item-row">
        <span>🌾 ${i.name} (${i.qty} KG × ₹${i.price}) — <em>Farmer: ${i.farmerName}</em></span>
        <strong>₹${i.qty * i.price}</strong>
      </div>
    `
    )
    .join("");

  const farmerControls = allowStatusUpdate
    ? `<div class="farmer-status-controls">
        <strong>Update Order Progress:</strong>
        <select onchange="updateOrderStatus('${order.orderId}', this.value)" style="max-width:230px;">
          ${ORDER_STAGES.map(
            (st) => `<option value="${st}" ${st === order.status ? "selected" : ""}>${st}</option>`
          ).join("")}
        </select>
      </div>`
    : "";

  return `
    <div class="order-card">
      <div class="order-top">
        <div>
          <span class="order-id">Order #${order.orderId}</span>
          <span class="muted-text"> • Placed on ${order.date}</span>
        </div>
        <span class="order-status-pill ${order.status === "Delivered" ? "delivered" : ""}">
          ● ${order.status}
        </span>
      </div>

      <div class="order-items-list">${itemsHTML}</div>

      <div class="order-meta-grid">
        <div><strong>Customer:</strong> ${order.customerName} (${order.customerMobile})</div>
        <div><strong>Delivery Address:</strong> ${order.address}</div>
        <div><strong>Payment:</strong> ${order.paymentMethod}</div>
        <div><strong>Total Paid (incl. ₹${order.deliveryFee} delivery):</strong> ₹${order.grandTotal}</div>
      </div>

      <div class="tracker-steps">${stepsHTML}</div>
      ${farmerControls}
    </div>
  `;
}

// BOOTSTRAP ON PAGE LOAD
seedDefaultData();
updateNavbarUI();
navigateTo("landing");
