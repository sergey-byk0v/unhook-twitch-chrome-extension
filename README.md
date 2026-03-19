# Twitch Clean Feed
This extention was heavily vibe-coded, only God knows what's inside 🙏

A lightweight browser extension designed to make Twitch less addictive. By removing recommended content, carousels, and unnecessary navigation, it helps you focus only on the creators you want to watch without getting sucked into endless scrolling.

## Features

* **Hides Top Navigation:** Removes the top navigation bar for a cleaner interface.
* **Cleans the Sidebar:** Removes distracting sections like "Live Channels" (recommended), "Recommended Channels", "Viewers Also Watch", and "Recommended Categories".
* **Blocks Homepage Distractions:** Hides the main feed, carousel, and grids on the Twitch home page.

## Installation

Since this is an unpacked extension, you can install it manually in Chromium-based browsers (Chrome, Edge, Brave, etc.):

1. Download or clone this repository to your local machine.
2. Open your browser and navigate to the extensions page (e.g., `chrome://extensions/`).
3. Toggle **Developer mode** on (usually located in the top right corner).
4. Click the **Load unpacked** button.
5. Select the folder containing the extension files (`manifest.json`, `styles.css`, `content.js`).

## Files Included

* `manifest.json`: Defines the extension settings (Manifest V3).
* `styles.css`: Contains the CSS rules to hide distracting Twitch elements.
* `content.js`: Handles logic for determining when to hide main page content.
