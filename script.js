let API_URL = "https://dummyjson.com/products?limit=100";

let dollarToRupee = 85;

let allProducts = [];
let cart = [];
let showCount = 8;

let productsDiv = document.getElementById("products");
let loadingMsg = document.getElementById("loadingMsg");
let errorMsg = document.getElementById("errorMsg");
let noProducts = document.getElementById("noProducts");
let searchBox = document.getElementById("searchBox");
let sortSelect = document.getElementById("sortSelect");
let categorySelect = document.getElementById("categorySelect");
let loadMoreBtn = document.getElementById("loadMoreBtn");
let countText = document.getElementById("countText");
let cartSection = document.getElementById("cartSection");

let savedCart = localStorage.getItem("myCart");
if (savedCart) {
  cart = JSON.parse(savedCart);
}

async function getProducts() {
  loadingMsg.style.display = "block";
  errorMsg.style.display = "none";
  loadMoreBtn.style.display = "none";

  try {
    let response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Server error");
    }

    let data = await response.json();
    allProducts = data.products;

    allProducts = allProducts.map(function (product) {
      product.price = Math.round(product.price * dollarToRupee);
      return product;
    });
    console.log(allProducts);

    loadingMsg.style.display = "none";
    makeCategoryOptions();
    showProducts();
  } catch (error) {
    console.log("Error:", error);
    loadingMsg.style.display = "none";
    errorMsg.style.display = "block";
  }
}

function makeCategoryOptions() {
  let categories = [];

  allProducts.forEach(function (product) {
    if (categories.includes(product.category) == false) {
      categories.push(product.category);
    }
  });

  categorySelect.innerHTML = '<option value="all">All Categories</option>';

  categories.forEach(function (cat) {
    let option = document.createElement("option");
    option.value = cat;
    option.innerText = cat.replaceAll("-", " ");
    categorySelect.appendChild(option);
  });
}

function showProducts() {
  let searchText = searchBox.value.toLowerCase();
  let sortValue = sortSelect.value;
  let selectedCategory = categorySelect.value;

  let list = allProducts.filter(function (product) {
    if (selectedCategory == "all") {
      return true;
    }
    return product.category == selectedCategory;
  });

  list = list.filter(function (product) {
    return product.title.toLowerCase().includes(searchText);
  });

  if (sortValue == "low") {
    list.sort(function (a, b) {
      return a.price - b.price;
    });
  } else if (sortValue == "high") {
    list.sort(function (a, b) {
      return b.price - a.price;
    });
  } else if (sortValue == "az") {
    list.sort(function (a, b) {
      return a.title.localeCompare(b.title);
    });
  }

  let visibleList = list.slice(0, showCount);

  let html = visibleList.map(function (product) {
    return (
      '<div class="card">' +
      '<img src="' + product.thumbnail + '" alt="product image" loading="lazy">' +
      "<h3>" + product.title + "</h3>" +
      '<p class="category">' + product.category.replaceAll("-", " ") + "</p>" +
      '<p class="price">₹' + product.price + "</p>" +
      '<button onclick="addToCart(' + product.id + ')">Add to Cart</button>' +
      "</div>"
    );
  });

  productsDiv.innerHTML = html.join("");

  countText.innerText = "Showing " + visibleList.length + " of " + list.length + " products";

  if (list.length == 0) {
    noProducts.style.display = "block";
  } else {
    noProducts.style.display = "none";
  }

  if (showCount >= list.length) {
    loadMoreBtn.style.display = "none";
  } else {
    loadMoreBtn.style.display = "block";
  }
}

function addToCart(id) {
  let found = false;

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].qty = cart[i].qty + 1;
      found = true;
    }
  }

  if (found == false) {
    let product = allProducts.find(function (p) {
      return p.id == id;
    });

    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      qty: 1
    });
  }

  saveCart();
  showCart();
}

function removeFromCart(id) {
  cart = cart.filter(function (item) {
    return item.id != id;
  });

  saveCart();
  showCart();
}

function saveCart() {
  localStorage.setItem("myCart", JSON.stringify(cart));
}

function showCart() {
  let totalItems = cart.reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);

  let totalPrice = cart.reduce(function (sum, item) {
    return sum + item.price * item.qty;
  }, 0);

  document.getElementById("cartCount").innerText = totalItems;
  document.getElementById("cartCount2").innerText = totalItems;
  document.getElementById("cartTotal").innerText = totalPrice;
  document.getElementById("cartTotal2").innerText = totalPrice;

  let cartItems = document.getElementById("cartItems");

  if (cart.length == 0) {
    cartItems.innerHTML = "<p>Cart is empty</p>";
  } else {
    let html = cart.map(function (item) {
      return (
        '<div class="cart-item">' +
        item.title + " - ₹" + item.price + " x " + item.qty +
        ' <button onclick="removeFromCart(' + item.id + ')">Remove</button>' +
        "</div>"
      );
    });
    cartItems.innerHTML = html.join("");
  }
}

searchBox.addEventListener("keyup", function () {
  showCount = 8;
  showProducts();
});

categorySelect.addEventListener("change", function () {
  showCount = 8;
  showProducts();
});

sortSelect.addEventListener("change", function () {
  showCount = 8;
  showProducts();
});

loadMoreBtn.addEventListener("click", function () {
  showCount = showCount + 8;
  showProducts();
});

document.getElementById("cartBtn").addEventListener("click", function () {
  if (cartSection.style.display == "block") {
    cartSection.style.display = "none";
  } else {
    cartSection.style.display = "block";
  }
});

document.getElementById("clearCartBtn").addEventListener("click", function () {
  cart = [];
  saveCart();
  showCart();
});

showCart();
getProducts();
