# Contributing
1. Create a branch: `git checkout -b feature/short-description`.
2. Keep changes small and focused. Content lives in `js/data.js`.
3. Test locally with `python3 -m http.server 8000` in light and dark mode and on a narrow (phone) screen.
4. Do not add inline `style=""`/`onclick=""` attributes or external scripts: the Content Security Policy blocks them.
5. Never commit secrets, keys or personal data.
6. Open a pull request describing what changed and why.
