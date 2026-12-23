# Security
The site is static; there are no secrets, accounts or databases in this repository.
- Report a vulnerability privately by email to justusndwigah@gmail.com (do not open a public issue).
- If you add a backend (payments, logins), keep keys in server-side environment variables, hash passwords with bcrypt/argon2, validate input on the server and add rate limiting.
- Enable on GitHub: branch protection for `main`, Dependabot alerts, secret scanning, two-factor authentication.
