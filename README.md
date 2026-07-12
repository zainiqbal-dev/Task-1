# Developer Command Center

[![Track](https://img.shields.io/badge/Track-Full_Stack_Development_(Interface_Phase)-blue?style=for-the-badge)]()
[![Batch](https://img.shields.io/badge/Batch-2026-brightgreen?style=for-the-badge)]()
[![Validation](https://img.shields.io/badge/Validation-WCAG_Compliant-success?style=for-the-badge)]()

## Overview

This is the responsive frontend interface for Project 1 of the DecodeLabs 2026 Industrial Training Track. The project is a single-page dashboard built entirely without frameworks. It follows a strict mobile-first approach, ensuring the layout scales cleanly from phones to ultrawide desktop monitors.

## Project Structure

The codebase is kept minimal and strictly divided into three core files to meet the evaluation requirements:

- `index.html` - The core structure. Uses standard semantic HTML5 tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`) for better accessibility and SEO.
- `style.css` - The styling layer. Built with a 2D CSS Grid for the main page layout and Flexbox for arranging individual components.
- `app.js` - A lightweight, vanilla JavaScript file that handles UI interactions and state changes without relying on any external libraries.

## Design & Styling

The interface follows the required 2026 design system constraints:

### Colors
- **Mocha Mousse (`#A5956F`)** - Primary color
- **Ethereal Blue (`#A0D4E0`)** - Accent color for interactive elements
- **Moonlit Grey (`#F2F0EA`)** - Background color

### Typography
- **Fonts:** Restricted to `Inter` and `Open Sans`.
- **Weights:** Only `400` (Regular), `600` (Semi-Bold), and `700` (Bold) are used.

### Fluid Sizing
Instead of relying heavily on media queries, the project uses the CSS `clamp()` function to smoothly scale typography and layout elements based on the viewport width.

## Local Setup

You don't need any build tools or package managers to run this project.

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/Task-1.git
   cd Task-1
   ```

2. Open `index.html` in your browser, or spin up a quick local server to view it:

   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```

## Validation

- The HTML and CSS have been validated for structural and syntax errors.
- The interface meets strict WCAG accessibility standards, including correct color contrast, keyboard navigation, and ARIA landmarks.
