# Images
The site loads `assets/images/<photo-id>.jpg` first and falls back to Unsplash if a file is missing.

- Download the current stock photos into this folder: `bash scripts/download-images.sh`
- Or replace any file here with your own photo using the **same filename** (JPG, about 1200 px wide, under 300 KB).
- To use a differently named file, set its path (e.g. `"assets/images/team-1.jpg"`) in `js/data.js`.
