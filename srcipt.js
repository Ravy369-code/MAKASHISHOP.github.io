// Filter Logic
function filterSelection(c) {
  var x, i;
  x = document.getElementsByClassName("product-card");
  if (c == "all") c = "";
  
  for (i = 0; i < x.length; i++) {
    // Hide items
    x[i].classList.remove("show");
    if (x[i].className.indexOf(c) > -1) {
        x[i].classList.add("show");
    } else {
        x[i].classList.add("hide");
        x[i].classList.remove("show");
    }
  }

  // Update active button state
  let btns = document.getElementsByClassName("filter-btn");
  for (let btn of btns) {
    btn.addEventListener("click", function() {
        document.querySelector(".filter-btn.active").classList.remove("active");
        this.classList.add("active");
    });
  }
}

// Simple Cart Logic
let count = 0;
const cartCount = document.getElementById('cart-count');
const buttons = document.querySelectorAll('.buy-btn');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        count++;
        cartCount.innerText = count;
        btn.innerText = "Added!";
        btn.style.background = "#10b981"; // Green for success
        setTimeout(() => {
            btn.innerText = "Add to Cart";
            btn.style.background = "#1e293b";
        }, 1000);
    });
});

// Initialize
filterSelection('all');
