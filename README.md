# Tech Timeline: The Journey of Innovation 🚀

A highly visual, premium web application that maps out the most profound technological milestones in human history. From the theoretical Difference Engine to the modern era of Generative AI, this interactive timeline takes users on a contextual journey of how our digital world evolved.

## ✨ Features

- **Interactive Timeline Layout**: Alternating left-to-right timeline nodes.
- **Dynamic Event Details**: Clicking on any timeline card dynamically fetches and loads rich, long-form content using JSON data, preventing messy static HTML duplication.
- **Light & Dark Mode**: A custom theme toggle seamlessly switches between a sleek deep-space dark mode and a clean, vibrant light mode.
- **Dynamic Animations**: Includes an IntersectionObserver to animate timeline nodes dynamically on scroll, and a custom background particle generator for ambient movement.
- **Responsive Design**: Flawlessly collapses into a single vertical column timeline on mobile devices.

## 📁 Project Structure

- `index.html`: The main timeline webpage.
- `event.html`: The dynamic template for displaying long-form event details.
- `style.css`: Contains the entire design system and CSS variables (no external CSS frameworks were used).
- `script.js`: Core logic for themes, scroll animations, dynamic particle generation, and routing.
- `event.js`: Handles URL parameter parsing and data injection.
- `events.json`: The database file holding all the content lore for each milestone.
- `assets/`: Contains custom imagery and graphics utilized across the timeline.

## 🚀 How to Run Locally

Because the project relies on the JavaScript `fetch` API to pull data from `events.json`, opening `index.html` directly in your browser (`file:///...`) will trigger standard browser CORS security errors, preventing the detailed event pages from loading. 

**To view the project properly:**

1. Navigate to the project root directory.
2. Double click the **`start_server.bat`** file.
3. This will instantly launch a local Python server and automatically open `http://localhost:8000/index.html` in your default browser! 

## 🛠️ Built With
- **HTML5** (Semantic structure)
- **Vanilla CSS3** (Custom properties, flexbox, animations, backdrop-filters)
- **Vanilla JavaScript (ES6)** (DOM manipulation, async fetching)
- **FontAwesome 6** (Vector icons)
