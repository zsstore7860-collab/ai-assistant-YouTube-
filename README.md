# CreatorPilot — AI YouTube Manager

A starter project for planning YouTube videos, drafting scripts and metadata, previewing browser text-to-speech, and optionally uploading videos through YouTube Data API OAuth.

## Project structure
- `client/` React + Vite mobile-friendly web app
- `server/` Express API and optional YouTube OAuth/upload routes
- `.github/workflows/android-apk.yml` builds a debug Android APK with GitHub Actions

## Run locally
1. Install Node.js 20+.
2. In the project root run `npm install`.
3. Run `npm install --prefix client` and `npm install --prefix server`.
4. Run `npm run dev`.

The built-in script templates work without an AI key. Optional OpenAI script generation requires an API key and may incur charges.

## Android APK
The GitHub Actions workflow builds a debug APK. Upload this whole repository to GitHub, then open **Actions**, select **Build Android APK**, and run the workflow. Download the APK from the workflow artifact when it completes.

## YouTube upload setup
YouTube upload requires a Google Cloud project, YouTube Data API v3 enabled, OAuth client credentials, and user authorization. Set `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `GOOGLE_REDIRECT_URI` in the server environment. Test with private uploads first.

## Important limitations / production security
This is a starter project, not a production-ready service. The sample stores OAuth tokens in server memory and they are lost on restart. Before public deployment, add user authentication, encrypted persistent token storage, CSRF protection, rate limiting, HTTPS, and per-user token isolation. Hosting and AI API use may cost money; free tiers and quotas can change. The APK wrapper requires the backend to be deployed and reachable.
