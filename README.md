# Vivian & Vincent Hair Studio - University Web Technologies Project

A clean, minimalist one-page website created for hair studio in Kraków.

🔗 **Live Demo (GitHub Pages):** https://liliiaivanets.github.io/vivian-and-vincent-hair-studio

---

## What does the website do?

The site presents the studio's services and allows visitors to interactively book an appointment:

* **Smooth-scrolling navigation** – a sticky header lets users jump straight to any section (*Price, Team, Looks, Book, Contact*). On smaller screens, the menu collapses into a responsive hamburger menu.
* **Price list & team** – a clear service menu in PLN and cards introducing the three studio stylists.
* **Hairstyle gallery (*Looks*)** – a 6-photo grid showcasing selected cuts and color work.
* **Interactive appointment booking (*Book*)** – a validated booking form that:
  * prevents selecting past dates,
  * dynamically updates available time slots based on the chosen stylist,
  * automatically assigns an available stylist for the selected time when *Any available stylist* is chosen,
  * displays a confirmation pop-up (Bootstrap Modal) with the booking summary.
* **Contact & location** – studio details with clickable phone and email links, plus an embedded Google Map pinned to ul. Krupnicza 30, Kraków.

---

## Implemented Requirements & Technologies

* **Semantic HTML5:** structured using `header`, `nav`, `main`, `section`, `article`, `figure`, and `footer`.
* **CSS3 (Layout & Styling):**
  * built with **CSS Grid** and **Flexbox**,
  * CSS variables (`:root`) for a consistent color palette and typography (*Cormorant Garamond* and *Plus Jakarta Sans*),
  * subtle animations and transitions (`:hover`, `transition`, and the `::after` pseudo-element for menu underlines).
* **JavaScript (`script.js`):** handles form submission, dynamic time-slot filtering, and stylist assignment.
* **Bootstrap 5:** used selectively for the responsive navbar, booking form controls, and confirmation modal.
* **Responsive Web Design:** adapts cleanly across desktops/laptops, tablets (`<= 992px`), and smartphones (`<= 768px`).
* **Accessibility:** descriptive `alt` text on all images, properly linked `<label>` elements, `aria-label` attributes, and visible keyboard focus indicators (`:focus-visible`).
* **Project Workflow:** built step-by-step with initial mockups preserved in the `mockups/` folder, a `.gitignore` file, and a clear Git commit history.

---

## Project Structure

```text
├── index.html      # main page
├── style.css       # styling, animations, responsive breakpoints
├── script.js       # booking form and time-slot logic
├── images/         # logo, team portraits, gallery photos
└── mockups/        # initial design
