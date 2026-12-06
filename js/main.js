// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.
// I used Claude to help me understand the logic and structure of the code. Then, I tried to write the code based on the instructions.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.

const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Menu";
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
noteBtn.addEventListener("click", () => {
    const isHidden = note.classList.toggle("d-none");
    noteBtn.textContent = isHidden ? "Show note" : "Hide note";
    noteBtn.setAttribute("aria-expanded", !isHidden);
});
const themeBtn = document.querySelector("#themeBtn");

// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.

themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});
// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } 
    return "$" + price;
  }

// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".

function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body d-flex flex-column">
          <h2 class="card-title">${item.title}</h2>
          <p>${item.category} · ${priceLabel(item.price)}</p>
          <button type="button" class="btn-solid theme-primary mt-auto save-btn"
                  data-id="${item.id}" aria-pressed="false">Save</button>
        </div>
      </div>
    </div>`;
}
const tourList = document.querySelector("#tourList");
const count = document.querySelector("#count");

// - Draw the cards into #tourList with map and join.
function renderCards() {
  tourList.innerHTML = items.map(cardHTML).join("");
  count.textContent = `Showing ${items.length} items`;
}

// Count the saved cards and show the number.
function updateSavedCount() {
  savedCount.textContent = tourList.querySelectorAll(".is-saved").length;
}

// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.
tourList.addEventListener("click", event => {
  const btn = event.target.closest(".save-btn");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const isSaved = btn.classList.toggle("is-saved");
  btn.textContent = isSaved ? "Saved" : "Save";
  btn.setAttribute("aria-pressed", isSaved);

  if (isSaved) {
    savedIds.push(id);
  } else {
    savedIds.splice(savedIds.indexOf(id), 1);
  }
  savedCount.textContent = savedIds.length;
});
