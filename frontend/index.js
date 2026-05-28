let cart = [];
let total = 0;

function updateFoodInput() {
  const foodInput = document.getElementById("cust-food");
  if (!foodInput) return;
  foodInput.value = cart.map(c => c.item).join(", ");
}

function renderCart() {
  const cartList = document.getElementById("cart-items");
  if (!cartList) return;
  cartList.innerHTML = "";

  cart.forEach((c, index) => {
    const li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      <span>${c.item} - ₹${c.price}</span>
      <button type="button" class="remove-item" data-index="${index}">Remove</button>
    `;
    cartList.appendChild(li);
  });

  const totalEl = document.getElementById("total");
  if (totalEl) totalEl.textContent = total;
  updateFoodInput();

  document.querySelectorAll(".remove-item").forEach(button => {
    button.addEventListener("click", function() {
      const itemIndex = Number(this.dataset.index);
      removeFromCart(itemIndex);
    });
  });
}

function addToCart(item, price) {
  cart.push({item, price});
  total += price;
  renderCart();
}

function removeFromCart(index) {
  if (index < 0 || index >= cart.length) return;
  total -= cart[index].price;
  cart.splice(index, 1);
  renderCart();
}

document.getElementById("pay-button").onclick = function() {
  if (total <= 0) {
    alert("Your cart is empty. Please add items before paying.");
    return;
  }

  const name = document.getElementById("cust-name").value.trim();
  const food = document.getElementById("cust-food").value.trim();
  const datetime = document.getElementById("cust-datetime").value;
  const mobile = document.getElementById("cust-mobile").value.trim();
  const address = document.getElementById("cust-address").value.trim();
  const pincode = document.getElementById("cust-pincode") ? document.getElementById("cust-pincode").value.trim() : "";

  if (!name || !food || !datetime || !mobile || !address || !pincode) {
    alert("Please fill in all details before paying.");
    return;
  }

  const url = `together.html?amount=${total}&name=${encodeURIComponent(name)}&food=${encodeURIComponent(food)}&datetime=${encodeURIComponent(datetime)}&mobile=${encodeURIComponent(mobile)}&address=${encodeURIComponent(address)}&pincode=${encodeURIComponent(pincode)}`;
  window.location.href = url;
};

renderCart();
