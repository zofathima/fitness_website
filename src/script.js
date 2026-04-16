// Fitness tracking variables
let entries = JSON.parse(localStorage.getItem("fitnessEntries")) || [];

// Function to add a new entry
function addEntry() {
  const activity = document.getElementById("activity").value.trim();
  const amount = document.getElementById("amount").value;

  if (!activity || !amount) {
    alert("Please enter both activity and amount.");
    return;
  }

  // Add entry with timestamp
  const entry = {
    activity,
    amount: parseInt(amount),
    date: new Date().toDateString(),
  };
  entries.push(entry);

  // Save to localStorage
  localStorage.setItem("fitnessEntries", JSON.stringify(entries));

  // Clear inputs
  document.getElementById("activity").value = "";
  document.getElementById("amount").value = "";

  // Update dashboard
  updateDashboard();
}

// Function to update dashboard stats
function updateDashboard() {
  const today = new Date().toDateString();
  const todayEntries = entries.filter((e) => e.date === today);

  // Calculate total minutes (assuming amount is minutes for workouts)
  const workoutTotal = todayEntries.reduce((sum, e) => sum + e.amount, 0);
  document.getElementById("workoutTotal").textContent = workoutTotal;

  // Check if any habit is completed (simple: if any entry has 'habit' in name, mark as done)
  const habitCompleted = todayEntries.some((e) =>
    e.activity.toLowerCase().includes("habit"),
  );
  document.getElementById("habitStatus").textContent = habitCompleted
    ? "✅"
    : "❌";

  // Calculate streak (consecutive days with at least one entry)
  let streak = 0;
  let checkDate = new Date();
  while (entries.some((e) => e.date === checkDate.toDateString())) {
    streak++;
    checkDate.setDate(checkDate.getDate() - 1);
  }
  document.getElementById("streak").textContent = streak;
}

// Initialize dashboard on load
updateDashboard();

// Carousel functionality
const images = document.querySelectorAll(".carousel img");
let currentIndex = 2; // Start with middle image as center

images.forEach((img, index) => {
  img.addEventListener("click", () => {
    // Reset all
    images.forEach((i) => {
      i.style.zIndex = "1";
      i.style.transform = "";
    });
    // Bring clicked to front
    img.style.zIndex = "10";
    img.style.transform = "rotate(0deg) translateX(0) scale(1.1)";
    currentIndex = index;
  });

  // Add hover to make hovered card the center with others peeking
  img.addEventListener("mouseenter", () => {
    img.style.transform = "rotate(0deg) translateX(0) scale(1.1)";
    img.style.zIndex = "10";

    images.forEach((other, i) => {
      if (other !== img) {
        const diff = i - index;
        const rotate = diff * 7; // Slightly stronger angle
        const translateX = diff * 55; // More spread on hover
        const scale = other === images[currentIndex] ? 1 : 0.98;
        other.style.transform = `rotate(${rotate}deg) translateX(${translateX}px) scale(${scale})`;
        other.style.zIndex = "1";
      }
    });
  });
});

// Reset on mouse leave
const carousel = document.querySelector(".carousel");
carousel.addEventListener("mouseleave", () => {
  images.forEach((img) => {
    img.style.transform = ""; // Reset to CSS default
    img.style.zIndex = "";
  });
});
