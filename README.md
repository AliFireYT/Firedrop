# Firedrop Android

Firedrop is an independent Android app project based on the Raindrop.io Android client source.

## Android build

Requirements: Node.js >= 22.13, JDK supported by the Android Gradle Plugin, Android SDK, and Android SDK Platform 37.

1. Copy `.env.example` to `.env`.
2. Install dependencies with `npm ci`.
3. Build a debug APK with `npm run build:debug`.
4. Build a release APK with `npm run build`. A release signing keystore must be configured separately.

The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

## Firebase and sign-in

Firebase Messaging dependencies and native integration are retained. The Google Services Gradle plugin is applied when an app-specific `android/app/google-services.json` exists. Keep that file private and do not commit it. Google/Apple sign-in configuration is supplied through the local `.env` file.

## Important

Changing the Android application ID does not create a new backend. The current app source still contains Raindrop service endpoints and account integration; those must be reviewed before treating Firedrop as an independent service.
