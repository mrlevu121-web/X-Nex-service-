# X NEX Services — Android build starter

This repository contains the reconstructed X NEX Services starter project.

## Build the Android debug APK in GitHub

1. Upload/push the complete repository to GitHub on the `main` branch.
2. Open the repository's **Actions** tab.
3. Select **Android APK build** and choose **Run workflow**, or push a commit to `main`.
4. Wait for the workflow to finish. If it succeeds, open the run and download the `xnex-services-debug-apk` artifact.
5. Extract the downloaded artifact ZIP to get `app-debug.apk`.

## Required Firebase setup

Copy `.env.example` to `.env` and fill in the Firebase web app values before using the app. Enable Email/Password authentication and configure Firestore and Storage in the Firebase project.

## Important status and limitations

- This is a reconstructed starter, not a finished production marketplace.
- Several page components are placeholder screens and still need their full workflows implemented.
- Firebase rules, callable functions, payments, identity verification, admin authorization, and data validation require a security review and end-to-end testing before real users or payments are allowed.
- The GitHub workflow builds a **debug APK** only. It is not a signed Play Store release.
- No APK is included in this source ZIP. The APK is produced only if the GitHub Actions build succeeds.
