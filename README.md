# Pocket Arcade

A local-first, offline game collection for iPhone, built with HTML, CSS, JavaScript, and Capacitor. All artwork is made from text, emoji, and CSS; gameplay makes no network requests.

## Run in a browser

Open `www/index.html` directly or serve the `www` directory with any static web server.

## Build the iOS project

Use Node.js 20 and Xcode on macOS:

```sh
npm install
npx cap add ios
npx cap sync ios
npx cap open ios
```

The GitHub Actions workflow at `.github/workflows/build-ipa.yml` builds an unsigned iOS app and uploads a downloadable `.ipa` artifact. An unsigned IPA is a build artifact for development workflows; installing it on a device requires an appropriate signing and distribution process.

## Games

Chess, Checkers, Quoridor, 8-Ball Pool, Connect 4, Othello/Reversi, Mancala, Battleship, Gomoku, Dots and Boxes, Tic-Tac-Toe, Ultimate Tic-Tac-Toe, Air Hockey, Pong, Rock Paper Scissors, Blackjack, UNO-style, Go/9x9, Chinese Checkers, Hex, Nim, Memory Duel, Sea Battle, Ludo, and Dominoes. Most board games support local pass-and-play as well as Easy, Medium, and Hard AI. Quick matches use a simulated turn opponent and the same difficulty selector.
