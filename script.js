// Task 1. Form Validation

document.querySelectorAll("form").forEach(form => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const input = form.querySelector("input");
    const value = input.value.trim();
    const errorId = "formError";

    // Remove old error message if any
    document.getElementById(errorId)?.remove();

    if (value === "") {
      const error = document.createElement("p");
      error.id = errorId;
      error.style.color = "red";
      error.textContent = "Please fill in this field before submitting!";
      form.appendChild(error);
      return;
    }

    // Detects which form is being submitted

    if (form.id === "subscribeForm" || form.closest("#popupForm")) {
      alert(`Thank you for subscribing with: ${value}`);
    } else {
      alert(`Your favorite player: ${value}`);
    }

    input.value = "";
  });
});


// Task 2. Accordion for FAQs - FIXED

document.addEventListener("DOMContentLoaded", () => {
  const accordionHeaders = document.querySelectorAll(".accordion-header");

  accordionHeaders.forEach(header => {
    // Ensure content is hidden initially
    const content = header.nextElementSibling;
    content.style.maxHeight = "0";
    
    header.addEventListener("click", () => {
      const isActive = header.classList.contains("active");
      
      // Close all other accordion items
      accordionHeaders.forEach(otherHeader => {
        if (otherHeader !== header) {
          otherHeader.classList.remove("active");
          otherHeader.nextElementSibling.style.maxHeight = "0";
        }
      });
      
      // Toggle current item
      if (!isActive) {
        header.classList.add("active");
        content.style.maxHeight = content.scrollHeight + "px";
      } else {
        header.classList.remove("active");
        content.style.maxHeight = "0";
      }
    });
  });
});


// Task 3. Popup Subscription Form

const popupBtn = document.getElementById("openPopup");
const popup = document.getElementById("popupForm");
const closeBtn = document.getElementById("closePopup");

if (popupBtn && popup && closeBtn) {
  popupBtn.addEventListener("click", () => {
    popup.style.display = "flex";
  });

  closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === popup) popup.style.display = "none";
  });
}


// Task 4. Change Background Color

const colorBtn = document.getElementById("colorChangeBtn");
if (colorBtn) {
  colorBtn.addEventListener("click", () => {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
  });
}

// Task 5. Display Current Date and Time

function updateDateTime() {
  const now = new Date();
  const options = { 
    year: "numeric", 
    month: "long", 
    day: "numeric", 
    hour: "2-digit", 
    minute: "2-digit", 
    second: "2-digit" 
  };
  const formatted = now.toLocaleString("en-US", options);
  const display = document.getElementById("datetime");
  if (display) display.textContent = `Current Date & Time: ${formatted}`;
}
setInterval(updateDateTime, 1000);
updateDateTime();


// Task 6. Greeting Based on Time (Switch)

const greetingDisplay = document.createElement("p");
greetingDisplay.className = "text-center fw-bold mt-3 fs-4 text-primary";
document.body.prepend(greetingDisplay);

function showGreeting() {
  const hour = new Date().getHours();
  let message = "";

  switch (true) {
    case (hour < 12):
      message = "🌅 Good morning, football fan!";
      break;
    case (hour < 18):
      message = "☀️ Good afternoon! Ready for a match?";
      break;
    default:
      message = "🌙 Good evening! Catch the highlights?";
  }
  greetingDisplay.textContent = message;
}
showGreeting();


// Task 7. Display Top Players using Object + Array + map

const topPlayers = [
  { name: "Vinícius Jr", club: "Real Madrid", goals: 18 },
  { name: "Jude Bellingham", club: "Real Madrid", goals: 15 },
  { name: "Harry Kane", club: "Bayern Munich", goals: 30 },
  { name: "Leroy Sané", club: "Bayern Munich", goals: 12 }
];

const playersContainer = document.createElement("div");
playersContainer.className = "container text-center my-4";
playersContainer.innerHTML = "<h3 class='mb-3'>⭐ Top Players This Season</h3>";

topPlayers.map(player => {
  const div = document.createElement("div");
  div.textContent = `${player.name} (${player.club}) — Goals: ${player.goals}`;
  div.className = "player-item p-2";
  playersContainer.appendChild(div);
});

// Insert players container after the cards section
const cardsSection = document.querySelector('.container .row');
cardsSection.parentNode.insertBefore(playersContainer, cardsSection.nextSibling);


// Task 8. Sound Effect for All Buttons

const sound = new Audio("./public/sound/click.mp3");
document.querySelectorAll("button, .btn").forEach(btn => {
  btn.addEventListener("click", () => {
    sound.currentTime = 0;
    sound.play().catch(() => {
      // Silent fail if audio can't play
    });
  });
});


// Task 9. Keyboard Event (Easter Egg)

document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "f") {
    const msg = document.createElement("div");
    msg.textContent = "⚽ Football Mode Activated!";
    msg.style.position = "fixed";
    msg.style.bottom = "20px";
    msg.style.right = "20px";
    msg.style.background = "#28a745";
    msg.style.color = "#fff";
    msg.style.padding = "10px 15px";
    msg.style.borderRadius = "10px";
    msg.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
    msg.style.zIndex = "1001";
    msg.style.transition = "opacity 1s ease";
    document.body.appendChild(msg);

    setTimeout(() => { msg.style.opacity = "0"; }, 1500);
    setTimeout(() => { msg.remove(); }, 2500);
  }
});


// Additional Feature: Theme Toggle

const themeToggle = document.createElement("button");
themeToggle.textContent = "🌙 Night Mode";
themeToggle.className = "btn btn-outline-secondary theme-toggle";
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("night-theme");
  themeToggle.textContent = document.body.classList.contains("night-theme") 
    ? "☀️ Day Mode" 
    : "🌙 Night Mode";
});
document.body.appendChild(themeToggle);