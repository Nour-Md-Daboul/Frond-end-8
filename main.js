const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");
if (bar) {
  bar.addEventListener("click", () => {
    nav.classList.add("active");
  });
}

if (bar) {
  bar.addEventListener("click", () => {
    nav.classList.remove("active");
  });
}
// *************

const cart = JSON.parse(localStorage.getItem("cart")) || [];
const addToCartButton = document.getElementById("add-to-cart");

addToCartButton.addEventListener("click", () => {
  const color = document.getElementById("product-color").value;
  const quantity = parseInt(document.getElementById("product-quantity").value);
  const productName = "تسوق وتمتع بأفضل المنتجات معنا";
  const productPrice = 50;

  if (!color) {
    alert("يرجى اختيار اللون!");
    return;
  }

  if (quantity <= 0 || isNaN(quantity)) {
    alert("يرجى إدخال كمية صالحة!");
    return;
  }

  const product = {
    name: productName,
    price: productPrice,
    color: color,
    quantity: quantity,
    total: productPrice * quantity,
  };

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("تمت إضافة المنتج إلى السلة!");
  console.log("السلة الحالية:", cart);
});
