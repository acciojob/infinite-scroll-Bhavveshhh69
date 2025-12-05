//your code here!
const list = document.getElementById("list");

// Add 10 default items on load
let count = 1;
function addInitialItems() {
  for (let i = 0; i < 10; i++) {
    addItem();
  }
}

function addItem() {
  const li = document.createElement("li");
  li.textContent = "Item " + count++;
  list.appendChild(li);
}

// Infinite scroll listener
window.addEventListener("scroll", () => {
  // Check if user reached bottom of the page
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
    // Add 2 new items
    addItem();
    addItem();
  }
});

addInitialItems();

