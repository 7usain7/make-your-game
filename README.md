# make-your-game

# To do:
- main menu
- pause menu with restart and continue
- stopwatch timer, lives (health) ✅
- Ensure 60 fps performance ✅



# Project Files Structure:
```
space-invaders/
│
├── index.html                 # Main HTML file
│
├── styles/
│   ├── main.css              # Main styles
│   ├── hud.css               # HUD/UI styles
│   ├── entities.css          # Entity-specific styles
│   └── menus.css             # Menu screens styles
│
├── js/
│   │
│   ├── main.js               # Entry point, initializes game
│   │
│   ├── core/                 # Game Engine Core
│   │   ├── Game.js           # Main game class & loop
│   │   ├── InputHandler.js   # Keyboard input management
│   │   ├── EntityManager.js  # Manages all entities
│   │   └── StateManager.js   # Game state management
│   │
│   ├── entities/             # Game Objects
│   │   ├── Player.js         # Player ship
│   │   ├── Enemy.js          # Enemy invaders
│   │   └── Bullet.js         # Projectiles
│   │
│   ├── systems/              # Game Systems
│   │   ├── EnemyFormation.js # Enemy grid movement
│   │   ├── ScoreSystem.js    # Score tracking & display
│   │   ├── LivesSystem.js    # Lives management
│   │   └── LevelSystem.js    # Level progression
│   │
│   ├── ui/                   # User Interface
│   │   └── HUD.js            # Heads-up display
│   │
│   ├── utils/                # Utilities
│   │   └─ FPS.js            # FPS counter & profiling
│   │
│   └── config/               # Configuration
│       └── Settings.js       # Game settings
│
├── assets/                   # Game Assets
│   └── sounds/               # Sound effects
│
└── README.md                 # Project readme

```