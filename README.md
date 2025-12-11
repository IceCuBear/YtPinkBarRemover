# YouTube Pink Progress Bar Remover

Restore YouTube’s classic red progress bar and accents. This lightweight UserScript overrides the recent pink accent color choices in the player and related UI elements. It injects a tiny stylesheet at document start and stays resilient across SPA navigation.

## Features

* Restores the player progress bar to classic red
* Covers hover/preview progress, scrubber ring, and Shorts progress line
* Works on desktop and mobile (`youtube.com` and `m.youtube.com`)
* Loads at `document-start` for seamless visuals
* Resilient to SPA navigation and dynamic head/style changes

## Installation

Option A — One‑click via raw URL (recommended)
1. Install **Violentmonkey** (recommended) or **Tampermonkey**.
2. Open this raw install/update URL in your browser and confirm the installation:
   https://raw.githubusercontent.com/IceCuBear/YtPinkBarRemover/refs/heads/main/YtPinkBarRemover.user.js

Option B — Manual
1. Install **Violentmonkey** or **Tampermonkey**.
2. Create a new userscript and paste the contents of `YtPinkBarRemover.user.js`.
3. Save and enable the script.

## Usage

Just install and browse YouTube. The script runs automatically on:

* `https://www.youtube.com/*`
* `https://m.youtube.com/*`

No UI or configuration is required. The progress bar and related accents will appear in red.

## Notes

* The script injects a small `<style>` tag and re‑asserts it if YouTube swaps or rewrites the document head during SPA navigation.
* The primary color used is `#f00` (classic red). If you prefer a different shade, you can edit the `RED` constant in the script.
* If YouTube changes internal class names, please open an issue or PR so we can update the selectors.

## License

Licensed under the GNU AGPLv3.

You are free to use, modify, and share this software under the terms of the AGPLv3. If you run a modified version as a network service, the AGPL requires that you make your modified source code available to users interacting with that service. Contributions and pull requests are welcome.
