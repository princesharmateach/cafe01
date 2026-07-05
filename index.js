let cart = [];

    // ADD TO CART
    function addToCart(name, price) {
      cart.push({ name, price });
      updateCart();
      alert(name + " added to cart ✅");
    }

    // UPDATE COUNT
    function updateCart() {
      document.getElementById("cart-count").innerText = cart.length;
    }

    // SHOW CART
    function showCart() {
      if (cart.length === 0) {
        alert("Cart is empty ❌");
        return;
      }

      let msg = "🛒 Cart Items:\n\n";
      let total = 0;

      cart.forEach((item, i) => {
        msg += (i + 1) + ". " + item.name + " - $" + item.price + "\n";
        total += item.price;
      });

      msg += "\nTotal = $" + total;

      alert(msg);
    }
