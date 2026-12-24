# Codeforces Dark Mode (Brave Extension)

A lightweight Manifest V3 browser extension for Brave that enables dark mode on Codeforces using pure CSS without altering any page text or DOM content.

## Features
- **Zero text modification**: Uses only CSS styling (`dark.css`) and a single root class toggle (`cf-dark-mode` on `<html>`), leaving all problem statements, formulas, code, usernames, and text nodes untouched.
- **No white flash**: Applies at `document_start`.
- **Preserves Codeforces colors**: Keeps user rank colors and verdict colors intact while improving readability for black-ink handles and transparent diagrams.
- **One-click toggle**: Enable or disable dark mode anytime from the Brave toolbar popup.

## Installation in Brave
1. Open Brave and navigate to `brave://extensions`.
2. Enable **Developer mode** (top-right toggle).
3. Click **Load unpacked**.
4. Select this folder: `/Users/brucewayne/Desktop/programming/test_antigravity/cf_dark_extension`.
5. Visit `https://codeforces.com` — dark mode will be active automatically.
