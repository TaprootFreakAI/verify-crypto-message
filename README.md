# Verify Crypto Message

This is a single-page application (SPA) that allows users to verify signed crypto messages by entering the address, message, and signature. The app interacts with a backend API to validate the signature against the provided data.

## Build and CI

`npm ci`, then `npm run lint` (ESLint) and `npm run build` (`tsc -b` type check and `vite build` into `dist/`, Node.js 24).

The GitHub Actions workflows run on GitHub-hosted runners only:

- `pr.yml` (checks "Lint" and "Build"): every pull request into `develop` or `main` must pass both. They also run on
  every push to `develop`, so the release pull request `develop` -> `main` has the checks on its head. They read no
  secret and deploy nothing.
- `dev.yml` / `prd.yml`: a push to `develop` / `main` (or `workflow_dispatch`) builds the app and uploads `dist/` by FTP
  to All-Inkl (dev.verifycryptomessage.com / verifycryptomessage.com).
- `auto-release-pr.yaml`: a push to `develop` opens the release pull request `develop` -> `main` if none is open.

Every run stays under ten minutes; make a slow job faster instead of raising its `timeout-minutes`. Every action from
outside this repository is pinned to a full commit SHA.
