let cart = [];
let total = 0;

// Add items to cart
function addToCart(item, price) {
  cart.push({item, price});
  total += price;

  let cartList = document.getElementById("cart-items");
  cartList.innerHTML = "";
  cart.forEach(c => {
    const li = document.createElement("li");
    li.textContent = `${c.item} - ₹${c.price}`;
    cartList.appendChild(li);
  });

  document.getElementById("total").textContent = total;
}

// Pay button → Razorpay checkout
document.getElementById('pay-button').onclick = function(e){
  if (total <= 0) {
    alert("Your cart is empty. Please add items before paying.");
    return;
  }

  const name = document.getElementById("cust-name").value;
  const mobile = document.getElementById("cust-mobile").value;

  if (!name || !mobile) {
    alert("Please fill in all details before paying.");
    return;
  }

  var options = {
    "key": "YOUR_RAZORPAY_KEY_ID", // from Razorpay dashboard
    "amount": total * 100, // Razorpay expects paise
    "currency": "INR",
    "name": "SR Homes Foods",
    "description": "Food Booking Payment",
    "handler": function (response){
        alert("Payment Successful! ID: " + response.razorpay_payment_id);
        window.location.href = "thank.html";
    },
    "prefill": {
        "name": name,
        "email": "customer@example.com",
        "contact": mobile
    },
    "theme": {
        "color": "#28a745"
    }
  };
  var rzp1 = new Razorpay(options);
  rzp1.open();
  e.preventDefault();
};
