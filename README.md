# AZ Problem Tracker

AZ Problem Tracker is a Chrome extension for bookmarking AlgoZenith problems from
`maang.in` problem pages and reopening them later from the extension popup.

## Features

- Adds a bookmark button on AlgoZenith problem pages.
- Saves bookmarked problems with their title, unique problem id, and URL.
- Shows saved problems in the popup.
- Opens a saved problem in a new tab with the play button.
- Removes saved problems with the delete button.
- Uses Chrome sync storage so bookmarks can follow the signed-in Chrome profile.

## Project Structure

```text
Chrome_Extension/
  manifest.json        Chrome extension manifest, permissions, popup, assets
  content.js           Injects the bookmark button into AlgoZenith problem pages
  popup.html           Popup markup
  popup.css            Popup styling
  popup.js             Renders, opens, and deletes saved bookmarks
  background.js        Manifest V3 service worker placeholder
  assets/              Extension icons and control images
  Theories/            Learning notes and reference docs
```

## How It Works

1. `content.js` runs on `https://maang.in/*`.
2. When the current page path starts with `/problems/`, it injects a bookmark
   image button into the problem page.
3. Clicking the bookmark button reads the problem title and URL, extracts a
   unique id from the URL, and stores the problem in `chrome.storage.sync`.
4. `popup.js` reads the saved list from storage and renders each problem with
   open and delete controls.

The storage key used by both scripts is:

```js
AZ_PROBLEM_KEY
```

## Local Installation

1. Open Chrome and go to `chrome://extensions`.
2. Enable `Developer mode`.
3. Click `Load unpacked`.
4. Select this folder:

```text
C:\Everything\Algozenith\DEV\Chrome_Extension
```

5. Pin the extension if you want quick access to the popup.

## Usage

1. Visit an AlgoZenith problem page on `https://maang.in/problems/...`.
2. Click the bookmark icon that appears near the problem title.
3. Open the extension popup to see saved problems.
4. Click the play icon to open a saved problem.
5. Click the delete icon to remove a saved problem.

## Permissions

- `storage`: saves bookmarked problems in Chrome sync storage.
- `tabs`: allows tab-related extension behavior.
- Content script access to `https://maang.in/*`: lets the extension add the
  bookmark button on AlgoZenith pages.

## Assets

The extension uses image assets from the `assets/` folder:

- `ext-icon.png`: extension icon
- `bookmark.png`: button injected into problem pages
- `play.png`: open problem from popup
- `delete.png`: remove problem from popup
- `edit.png` and `save.png`: currently available but not used by the popup

## Development Notes

- This is a plain JavaScript Chrome Extension using Manifest V3.
- There is no build step; edit the files directly and reload the extension from
  `chrome://extensions`.
- `background.js` is currently only a placeholder.
- If saved bookmarks do not appear, inspect `content.js` and the extension
  console. The current `getCurrentBookmarks` function should read from
  `chrome.storage.sync`, so it is the first place to check.
