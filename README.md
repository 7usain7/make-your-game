# make-your-game

Space Invaders: a fast-paced, classic arcade-style game built using plain JavaScript, HTML, and CSS

## How to Play

- Move: Use the Left and Right Arrow Keys OR "a" and "d" to move horizontally.
- Shoot: Press "Spacebar" to fire.
- Pause: Press Esc or P to pause the game.

## Game Mechanics & Systems

#### Score System

- Destroying a single enemy awards you 10 points.

#### Level System

The game gets progressively harder with each level:

- Enemy Count: The number of rows and columns of enemies increases.
- Enemy Firing Rate: The enemys shots cooldown decreases (enemies shoot faster) as the level number increases.

## How to Run

1. Using Live Server

- Open the project folder in VS Code
- Right-click on index.html
- Choose "Open with Live Server"

2. Use npx http-server

- `npm install http-server --save-dev`

- `npx http-server`

## Team Members

- Ali Hussain #alimadan
- Hussain Abdulrasool #habdulras

# Project Files Structure:

```
space-invaders/
│
├── index.html
│
├── styles/
│   ├── main.css
│   ├── hud.css
│   ├── entities.css
│   └── menus.css
│
├── js/
│   │
│   ├── main.js
│   │
│   ├── config/
│   │   └── Settings.js
│   │
│   ├── core/
│   │   ├── Game.js
│   │   ├── InputHandler.js
│   │   ├── EntityManager.js
│   │   └── StateManager.js
│   │
│   ├── entities/
│   │   ├── Player.js
│   │   ├── Enemy.js
│   │   └── Bullet.js
│   │
│   ├── systems/
│   │   ├── EnemyFormation.js
│   │   ├── LevelSystem.js
│   │   ├── LivesSystem.js
│   │   ├── ScoreSystem.js
│   │   └── Timer.js
│   │
│   ├── ui/
│   │   ├── GameOverMenu.js
│   │   ├── MainMenu.js
│   │   └── PauseMenu.js
│   │
│   └── utils/
│       ├── FPS.js
│       └── SoundManager.js
│
├── assets/
│   ├── favico.png
│   └── sounds/
│       ├── explosion.wav
│       ├── falling-hit.wav
│       ├── game-over.wav
│       ├── invaderkilled.wav
│       └── shoot.wav
│
└── README.md

```

## License

This project is proprietary. The code is publicly visible for portfolio and viewing purposes only. No unauthorized copying, modification, or distribution is permitted. See [LICENSE](LICENSE) for details.
