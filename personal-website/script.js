// Clock
function showTime() {
  const now = new Date();
  document.getElementById("clock").innerHTML = now.toLocaleTimeString();
}
setInterval(showTime, 1000);

// Welcome Message
function showMessage() {
  alert("Welcome to my Computer Science Portfolio!");
}

// Dark Mode Toggle
function toggleDark() {
  document.body.classList.toggle("dark-mode");
}

// Form Validation
function validateForm() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (name === "" || email === "") {
    alert("Please fill out all fields.");
    return false;
  }

  if (!email.includes("@")) {
    alert("Please enter a valid email.");
    return false;
  }

  alert("Form submitted successfully!");
  return true;
}