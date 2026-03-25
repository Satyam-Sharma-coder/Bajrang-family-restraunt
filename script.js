let cart = {};
let total = 0;

function addToCart(id, price, name) {
  if (cart[id]) {
    cart[id].qty++;
  } else {
    cart[id] = { name, price, qty: 1 };
  }
  updateCart();
}

function removeItem(id) {
  if (cart[id]) {
    cart[id].qty--;
    if (cart[id].qty <= 0) delete cart[id];
  }
  updateCart();
}

function updateCart() {
  let cartList = document.getElementById("cart-list");
  cartList.innerHTML = "";
  total = 0;

  document.querySelectorAll("[id^='qty-']").forEach(el => el.innerText = "0");

  for (let id in cart) {
    let item = cart[id];
    let itemTotal = item.price * item.qty;

    let li = document.createElement("li");
    li.innerText = `${item.name} x ${item.qty} = ₹${itemTotal}`;
    cartList.appendChild(li);

    document.getElementById("qty-" + id).innerText = item.qty;

    total += itemTotal;
  }

  document.getElementById("total").innerText = "कुल: ₹" + total;
}

function placeOrder() {
  if (Object.keys(cart).length === 0) {
    alert("Cart is empty!");
    return;
  }

  let popupItems = document.getElementById("popup-items");
  popupItems.innerHTML = "";

  let message = "Hello, I want to order:\n\n";

  for (let id in cart) {
    let item = cart[id];
    let itemTotal = item.price * item.qty;

    let p = document.createElement("p");
    p.innerText = `${item.name} x ${item.qty} = ₹${itemTotal}`;
    popupItems.appendChild(p);

    message += `${item.name} x ${item.qty} = ₹${itemTotal}\n`;
  }

  message += `\nTotal: ₹${total}`;

  document.getElementById("popup-total").innerText = "Total: ₹" + total;

  window.finalMessage = message;

  document.getElementById("popup").style.display = "flex";
}

function confirmOrder() {
  let phone = "918193909292";
  let url = `https://wa.me/${phone}?text=${encodeURIComponent(window.finalMessage)}`;
  window.open(url, "_blank");
  closePopup();
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}