# Joypad Mini Games

An offline iPhone game collection built with HTML, CSS, JavaScript, and Capacitor. The fixed-height mobile interface has a three-column illustrated game shelf and a pre-game chooser for AI difficulty or local two-player play. Arcade titles use per-game modules on a shared 60 fps canvas physics loop; board titles use modular turn-based rule engines. SVG artwork, synthesized sound, tactile effects, and all gameplay logic are bundled locally; runtime gameplay makes no network requests.

## Run in a browser

Serve the `www` folder from any local static web server and open the local address. ES modules are used, so opening `index.html` directly with a `file:` URL may be blocked by the browser.

## Build the iOS project

Use Node.js 20 and Xcode on macOS:

```sh
npm install
npx cap add ios
npx cap sync ios
npx cap open ios
```

GitHub Actions (`.github/workflows/build-ipa.yml`) builds an unsigned iOS app and uploads a downloadable `.ipa` artifact.

## Game modules

Sixteen canvas arcade and sports games: 8-Ball Pool, Air Hockey, Ping Pong, Finger Soccer, Mini Golf, Bowling, Archery, Knife Hit, Fruit Slice, Sumo Push, Tank Battle, Car Drift Racing, Flappy Duel, Snake Arena, Brick Breaker Duel, and Whack-a-Mole.

Five casual puzzle games: Color Cards, Word Guess, Tap Match, Number Connect, and Sudoku.

Sixteen strategy and quick-play games: Quoridor, Chess, Checkers, Connect 4, Othello / Reversi, Mancala, Battleship, Gomoku, Dots and Boxes, Ultimate Tic-Tac-Toe, Tic-Tac-Toe, Ludo, Chinese Checkers, Hex, Memory Match Duel, and Blackjack / 21.
