# Harekat 2 — Update 6.0.0 Testing Countdown

A static countdown website built with HTML, CSS, and JavaScript.

## Files
- `index.html` — page structure and content
- `style.css` — design and responsive layout
- `script.js` — live countdown logic

## Run locally
Open `index.html` in a web browser.

## Publish with GitHub Pages
1. Create a new GitHub repository.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for publishing. GitHub Pages will show your website URL in the Pages settings.

## Change the countdown date
Edit `testingStart` in `script.js`:
```js
const testingStart = new Date("2026-12-07T20:00:00+03:00").getTime();
```
Also update the displayed schedule in `index.html` if the date or time changes.

**Schedule note:** 8:00 PM (UTC+3) is an estimate, not an official announcement.

## Credits
Created & designed by **AMIR GAMING**.
Community project — not an official Devlaps website.
