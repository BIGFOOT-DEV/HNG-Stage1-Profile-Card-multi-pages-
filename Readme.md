Multi-Page Profile & Contact Website

This project is a small, fully responsive, multi-page website built with vanilla HTML, CSS, and JavaScript. It features a modern glassmorphism design theme and is structured as a personal portfolio site with three main sections: a Profile Card, an About Me page, and a Contact form with client-side validation.

✨ Features

Three Distinct Pages: Home (index.html), About Me (about.html), and Contact Me (contact.html).

Glassmorphism Design: A modern, visually engaging blurred transparent card effect across all main elements.

Real-Time Clock (Home): Displays the current date, 24-hour time, and milliseconds, updating rapidly on the main profile card.

Client-Side Form Validation: The Contact form uses JavaScript for basic validation (required fields, email format, minimum message length) and error display.

Clear Navigation: Simple navigation links on all pages to move between sections.

🛠 Technology Stack

HTML5: Provides the structure and semantic markup for the three pages.

CSS3 (style.css): Custom styling, including the background gradient, layout, glassmorphism effect, and responsive media queries.

CSS Reset (resetstylesheet.css): A modern CSS reset to ensure consistent styling across browsers.

JavaScript (script.js): Contains two main functions:

showTime(): Updates the real-time clock on the home page.

Form Submission Logic: Handles validation and success messaging for the contact form.

Font Awesome: Used for social media and navigation icons.

Google Fonts: Uses the clean and legible Roboto font family.

🚀 How to Run Locally

This project is a static website and requires no server-side dependencies or build tools.

Prerequisites

You only need a modern web browser (like Chrome, Firefox, or Edge).

Steps

Clone or Download the Repository

If this project is in a GitHub repository, you would clone it:

git clone [https://hng-stage1-profile.netlify.app/]
cd profile-card-project

If you only have the files, ensure they are all in the correct directory structure:

.
├── index.html

├── about.html

├── contact.html

├── style.css

├── resetstylesheet.css

├── script.js

└── Image/ (folder)

└── github.jpg (profile picture)

(Note: All HTML pages reference the image path as /Image/github.jpg. Please ensure your profile image is located in the Image folder and is named github.jpg for it to display correctly.)\*

Open the File in Your Browser

Simply locate the main entry point, index.html, in your file explorer and double-click it.

OR

Right-click on index.html and select "Open with" and choose your preferred web browser.

The website will load instantly on the profile card page (index.html). You can then navigate to the other pages using the links at the bottom.

📂 Project Structure

File Name

Description

index.html

Home Page: Displays the main profile card with real-time clock and social links.

about.html

About Page: Contains biographical information, goals, and notes.

contact.html

Contact Page: Features a form for users to send a message, complete with client-side validation.

style.css

Global styling for all three pages, defining the layout and visual theme.

resetstylesheet.css

CSS reset to ensure visual consistency across different browsers.

script.js

JavaScript logic for the real-time clock and contact form validation.

Image/github.jpg

The profile picture used in the card, located in the Image/ folder.
