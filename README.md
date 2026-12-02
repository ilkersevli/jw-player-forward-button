# JW Player 10s Forward Button

A lightweight Tampermonkey user script that clones the JW Player rewind control, mirrors its icon horizontally (`scaleX(-1)`), and inserts a **+10 seconds** forward button right beside it.


<img width="1428" height="100" alt="image" src="https://github.com/user-attachments/assets/b37913aa-b81d-4dda-9b2e-445243aee93c" />

## How It Works

- **XPath Fallback Lookup:** Checks multiple predefined DOM paths (`REWIND_XPATHS`) to locate the existing rewind button across different player layouts.
- **Duplicate Guard:** Checks for `.jw-icon-rewind.forward` inside the parent container before inserting so polling does not create duplicate buttons.
- **Dynamic DOM Support:** Runs an initial check on `window` `load` and polls every `2000ms` to handle players rendered dynamically after page load.
- **Media Seeking:** Increments `video.currentTime` by `10` seconds when clicked.

## Installation

1. Install **Tampermonkey** in your browser.
2. Open `jw-player-forward-button.user.js` in this repository and click **Raw** (or copy its code into a new user script).
3. Save and enable the script.

## Notes & Limitations

- Because this script relies on absolute XPath selectors, layout changes in JW Player or surrounding page containers may require updating `REWIND_XPATHS`.
- YouTube (`*://*.youtube.com/*`) is excluded via `@exclude`.

## License

This project is licensed under the [MIT License](LICENSE).
