// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}


// Task 1: Variables
const myName = "Minghao";
const myCity = "New York";
let visits = 0;
visits = visits + 1;
show(`Hello, ${myName} from ${myCity}. Visits: ${visits}`);

// Task 2: Function and if (ticketLabel)
// the ticketLabel is age
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}
show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Array of places
const places = ["Robarts Library", "MN building", "UTM Student Centre", "Davis Building", "CCT Building"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places) {
  show(`Place: ${place}`);
}

// Task 4: Array of objects
const menu = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Pizza", category: "Meals", price: 6 },
  { title: "Egg Sandwich", category: "Snacks", price: 6 },
  { title: "Pad Thai", category: "Meals", price: 14 }
];
for (const dish of menu) {
  show(`${dish.title}: $${dish.price}`);
}

// Task 5: Function with a loop (totalPrice)
function totalPrice(list) {
  let total = 0;
  for (const entry of list) {
    total = total + entry.price;
  }
  return total;
}
show(`Total price: $${totalPrice(menu)}`);