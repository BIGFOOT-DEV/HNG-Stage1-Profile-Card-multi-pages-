function showTime() {
      const now = new Date();

      const date = now.toLocaleDateString('en-GB', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      const time = now.toLocaleTimeString('en-GB', {
        hour12: false,  // use 24-hour format
      });

      const milliseconds = now.getMilliseconds().toString().padStart(3, '0');

      document.getElementById("currentTime").textContent =
        `${date}, ${time}.${milliseconds}`;
}

setInterval(showTime, 100); // updates every 100ms

   
   
const form = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let isValid = true;

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const subject = form.subject.value.trim();
  const message = form.message.value.trim();

  // Reset errors
  document.querySelectorAll("small").forEach(s => s.textContent = "");

  if (!name) {
    document.querySelector('[data-testid="test-contact-error-name"]').textContent = "Name is required";
    isValid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.querySelector('[data-testid="test-contact-error-email"]').textContent = "Enter a valid email";
    isValid = false;
  }

  if (!subject) {
    document.querySelector('[data-testid="test-contact-error-subject"]').textContent = "Subject is required";
    isValid = false;
  }

  if (message.length < 10) {
    document.querySelector('[data-testid="test-contact-error-message"]').textContent = "Message must be at least 10 characters";
    isValid = false;
  }

  if (isValid) {
    successMsg.style.visibility = "visible";
    form.reset();

    // ✅ Redirect to index.html after 5 seconds
    setTimeout(() => {
      window.location.href = "/index.html";
    }, 5000);
  }
});

