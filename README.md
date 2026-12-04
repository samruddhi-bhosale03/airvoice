# AirVoice: Sign Language to Speech

AirVoice helps people who cannot speak communicate. It recognizes hand signs
through the webcam, shows the text, and speaks it out loud.

**Live demo:** https://airvoice-eta.vercel.app/

## Features

- Indian Sign Language (ISL) and American Sign Language (ASL) support
- Real-time hand tracking in the browser with Google MediaPipe
- 5-second recognition window for each sign
- Automatic text-to-speech for recognized signs
- Quick Communication messages for everyday phrases
- Login and logout
- Step-by-step instructions for first-time users

## Built with

React, TypeScript, Vite, MediaPipe Tasks Vision, Web Speech API

## How to use

1. Log in and read the instructions page.
2. Choose your sign language.
3. Click Start Camera and allow camera access.
4. Keep your whole hand and all five fingers visible.
5. Click Recognize Sign and hold your sign steady for 5 seconds.

## Run it locally

Run `npm install`, then `npm run dev`.

## Limitations

- Recognizes a small set of static, one-hand signs (prototype).
- Real sign languages also use movement and two hands, which is future work.
- Accounts are stored in the browser (local storage), not on a server.

## Future work

- More signs, including two-hand signs and movement
- Cloud login (for example Firebase)
- Saved sign history