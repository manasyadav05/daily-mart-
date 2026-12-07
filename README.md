# everydayMart (DailyMart) — Online Shopping Store

A lightweight, responsive front-end e-commerce web application built with vanilla **HTML**, **CSS**, and **JavaScript**. It fetches up to 100 products from the [DummyJSON Products API](https://dummyjson.com/products?limit=100), converts prices from USD to INR (`₹`), supports real-time search, category filtering, sorting, pagination, and persists the shopping cart in `localStorage`.

---

## Features

- **Live Product Search:** Filters products dynamically by title as you type.
- **Category Filtering:** Automatically populates unique product categories from the API response (`All Categories` included).
- **Multi-Option Sorting:** Sort products by:
  - Price: Low to High
  - Price: High to Low
  - Name: A to Z
- **Pagination ("Load More"):** Displays 8 products initially and reveals 8 additional products on each click.
- **Persistent Shopping Cart:**
  - Add items to cart (automatically increments quantity if the product already exists).
  - Remove individual items or clear the entire cart with one click.
  - Real-time total item count and total price (`₹`) calculation.
  - Saved automatically in browser `localStorage` (`myCart`) so cart items remain intact after page reload.
- **UI States Handling:** Includes loading indicator, empty search/filter state (`No products found.`), and API error state with a retry button.
- **Responsive Design:** Adapts cleanly across screen sizes using CSS Grid and media queries:
  - Desktop: 4 columns
  - Tablet (`≤ 900px`): 2 columns
  - Mobile (`≤ 500px`): 1 column

---

## Project Structure

    ├── index.html   # Main page layout, header, cart section, filter bar, and product grid
    ├── style.css    # Styling, product cards, hover transitions, and responsive layout rules
    └── script.js    # API fetching, INR price conversion, search/filter/sort, and cart logic

---

## Getting Started

No build tools, package managers, or backend setup required:

1. Clone or download this repository:
   ```bash
   git clone <your-repository-url>
   ```
2. Ensure `index.html`, `style.css`, and `script.js` are in the same directory.
3. Open `index.html` directly in any web browser (or run via VS Code **Live Server**).

---

## Configuration

Core settings at the top of `script.js`:

- `API_URL` — Product endpoint URL (default: `"https://dummyjson.com/products?limit=100"`)
- `dollarToRupee` — USD to INR conversion rate multiplier (default: `92`)
- `showCount` — Number of products displayed initially and loaded per click (default: `8`)

---

## Tech Stack

- **HTML5**
- **CSS3** (Flexbox, CSS Grid, Media Queries)
- **JavaScript (ES6+)** (Fetch API, Async/Await, DOM Manipulation, LocalStorage)
- **API:** [DummyJSON](https://dummyjson.com/)
