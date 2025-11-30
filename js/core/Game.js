import { SETTINGS } from "../config/Settings.js";
import { FPSCounter } from "../utils/FPS.js";
import { InputHandler } from "./InputHandler.js";
import { Player } from "../entities/Player.js";
import { EntityManager } from "./EntityManager.js";
import { ScoreSystem } from "../systems/ScoreSystem.js";
import { LevelSystem } from "../systems/LevelSystem.js";
import { LivesSystem } from "../systems/LivesSystem.js";
import { Timer } from "../systems/Timer.js";
import { PauseMenu } from "../ui/PauseMenu.js";
import { MainMenu } from "../ui/MainMenu.js";
import { GameOverMenu } from "../ui/GameOverMenu.js";
import { SoundManager } from "../utils/SoundManager.js";

export class Game {
  constructor() {
    this.pauseKeyPressed = false;
    this.isRunning = false;
    this.isPaused = false;
    this.lastTimestamp = 0;
    this.deltaTime = 0;
    this.fpsCounter = new FPSCounter();
    this.gameContainer = document.getElementById("game-container");
    this.inputHandler = new InputHandler();
    this.player = null;

    this.createGameLayers();

    window.addEventListener("resize", () => this.handleResize());

    this.createHUDContainer();

    this.Timer = new Timer();
    this.Timer.createTimerDisplay();
    this.Timer.start();

    this.createFPSDisplay();

    this.scoreSystem = new ScoreSystem();
    this.scoreSystem.createScoreDisplay();

    this.levelSystem = new LevelSystem();
    this.levelSystem.createLevelDisplay();

    this.LivesSystem = new LivesSystem();
    this.LivesSystem.createLivesDisplay();

    this.soundManager = new SoundManager();

    this.entityManager = new EntityManager(this.scoreSystem, this.levelSystem, this.LivesSystem, this.soundManager);

    this.setupVisibilityHandler();

    this.pauseMenu = new PauseMenu(
      () => this.resume(),
      () => this.restart(),
      () => this.quitToMenu()
    );

    this.gameOverMenu = new GameOverMenu(
      () => this.restart(),
      () => this.quitToMenu()
    );

    this.entityManager.setGameOverCallback(() => this.gameOver());
    this.entityManager.setWinCallback(() => this.win());
  }

  createGameLayers() {
    // Create a single container for all game entities (single layer)
    if (!document.getElementById("entities-container")) {
      const entitiesContainer = document.createElement("div");
      entitiesContainer.id = "entities-container";
      entitiesContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10;
        will-change: transform;
      `;
      this.gameContainer.appendChild(entitiesContainer);
    }
  }

  createHUDContainer() {
    // Create HUD container if it dos not exist
    if (!document.getElementById("hud-container")) {
      const hudContainer = document.createElement("div");
      hudContainer.id = "hud-container";
      hudContainer.className = "hud-container";

      const hudLeft = document.createElement("div");
      hudLeft.className = "hud-left";
      hudLeft.id = "hud-left";

      const hudCenter = document.createElement("div");
      hudCenter.className = "hud-center";
      hudCenter.id = "hud-center";

      const hudRight = document.createElement("div");
      hudRight.className = "hud-right";
      hudRight.id = "hud-right";

      hudContainer.appendChild(hudLeft);
      hudContainer.appendChild(hudCenter);
      hudContainer.appendChild(hudRight);

      document.body.appendChild(hudContainer);
    }
  }

  createFPSDisplay() {
    // Create FPS display
    this.fpsDisplay = document.createElement("div");
    this.fpsDisplay.id = "fps-counter";
    this.fpsDisplay.className = "hud-item";
    this.fpsDisplay.innerHTML = "FPS: 60";

    document.getElementById("hud-right").appendChild(this.fpsDisplay);
  }

  gameLoop(timestamp) {
    // Always request next frame FIRST (even if paused)
    this.animationID = requestAnimationFrame((TimeStamp) =>
      this.gameLoop(TimeStamp)
    );

    const pauseKeyDown = this.inputHandler.isKeyPressed('Escape') || this.inputHandler.isKeyPressed('p');

    if (pauseKeyDown && !this.pauseKeyPressed) {
      this.pauseKeyPressed = true;
      if (this.isPaused) {
        this.resume();
      } else {
        this.pause();
      }
    } else if (!pauseKeyDown) {
      this.pauseKeyPressed = false;
    }

    if (this.isPaused) {
      // Still loop but no update to game logic
      return;
    }

    // Calculate deltaTime (time since last frame in seconds)
    if (this.lastTimestamp === 0) {
      this.lastTimestamp = timestamp;
    }
    this.deltaTime = (timestamp - this.lastTimestamp) / 1000;
    this.lastTimestamp = timestamp;

    this.fpsCounter.update();

    this.update(this.deltaTime);
    this.render();

    this.updateFPSDisplay();
  }

  update(deltaTime) {
    if (this.player) {
      this.player.update(deltaTime, this.inputHandler, SETTINGS.GAME_WIDTH);

      if (this.inputHandler.isKeyPressed(" ") && this.player.canShoot()) {
        if (this.player.shoot()) {
          const spawnPos = this.player.getBulletSpawnPosition();
          this.entityManager.createplayerBullet(spawnPos.x, spawnPos.y);
          this.soundManager.playSound('playerShoot');
        }
      }
    }
    this.entityManager.update(deltaTime);
  }

  render() { }

  setupVisibilityHandler() {
    document.addEventListener('visibilitychange', this.handleVisibilityChange.bind(this));
  }

  handleVisibilityChange() {
    if (document.hidden) {
      if (this.isRunning && !this.isPaused) {
        this.pause();
      }
    } else {
      if (this.isRunning && this.isPaused) {
        // auto-resume:
        // this.resume();
      }
    }
  }

  updateFPSDisplay() {
    const fps = this.fpsCounter.getFPS();
    let color = "lime";

    if (fps < 55) color = "yellow";
    if (fps < 45) color = "red";

    this.fpsDisplay.style.color = color;
    this.fpsDisplay.innerHTML = `FPS: ${fps}`;
  }

  start() {
    if (this.isRunning) return;

    this.isRunning = true;
    this.isPaused = false;
    this.lastTimestamp = 0;

    const playerX = SETTINGS.GAME_WIDTH / 2 - 20;
    const playerY = SETTINGS.GAME_HEIGHT - 100;
    this.player = new Player(playerX, playerY, SETTINGS.PLAYER_SPEED);

    this.entityManager.setPlayer(this.player);

    this.entityManager.createEnemyFormation(this.levelSystem.getLevel());
    // Start the game loop
    this.gameLoop(0);
  }

  pause() {
    if (!this.isRunning || this.isPaused) return;
    this.isPaused = true;
    this.Timer.pause();
    this.pauseMenu.show();
  }

  resume() {
    if (!this.isPaused) return;
    this.pauseMenu.hide();
    this.isPaused = false;
    this.lastTimestamp = 0;
    this.Timer.start();
  }

  quitToMenu() {
    this.stop(true);

    const hud = document.getElementById("hud-container");
    if (hud) {
      document.body.removeChild(hud);
    }

    let game = null;

    const mainMenu = new MainMenu(() => {
      game = new Game();
      game.start();
    });
  }

  restart() {
    this.stop(true);

    this.scoreSystem.resetScore();
    this.levelSystem.resetLevel();
    this.LivesSystem.resetLives();
    this.Timer.reset();

    this.start();
  }

  stop(reset = false) {
    this.isRunning = false;
    if (this.animationID) {
      cancelAnimationFrame(this.animationID);
    }
    this.Timer.pause();

    if (reset) {
      if (this.player) {
        this.player.destroy();
        this.player = null;
      }
      this.entityManager.destroy();
    }
  }

  gameOver() {
    this.stop();
    this.gameOverMenu.showGameOver(this.scoreSystem.getScore(), this.Timer.getTime());
    this.soundManager.playSound('gameOver');
  }

  win() {
    this.stop();
    this.gameOverMenu.showWin(this.scoreSystem.getScore(), this.Timer.getTime());
  }

  async initSounds() {
    await this.soundManager.loadSound('playerShoot', '../../assets/sounds/shoot.wav');
    await this.soundManager.loadSound('playerHit', '../../assets/sounds/explosion.wav');
    await this.soundManager.loadSound('hit', '../../assets/sounds/falling-hit.wav');
    await this.soundManager.loadSound('gameOver', '../../assets/sounds/game-over.wav', 0.8);
  }

  handleResize() {
    const oldWidth = SETTINGS.GAME_WIDTH;
    const oldHeight = SETTINGS.GAME_HEIGHT;

    // Update SETTINGS with new dimensions
    SETTINGS.GAME_WIDTH = window.innerWidth;
    SETTINGS.GAME_HEIGHT = window.innerHeight;

    if (!this.isRunning) return;

    // Reposition player to maintain relative position
    if (this.player) {
      const playerXPercent = this.player.x / oldWidth;
      this.player.x = playerXPercent * SETTINGS.GAME_WIDTH;
      const distanceFromBottom = oldHeight - this.player.y;
      this.player.y = SETTINGS.GAME_HEIGHT - distanceFromBottom;

      this.player.x = Math.max(0, Math.min(this.player.x, SETTINGS.GAME_WIDTH - this.player.width));
      this.player.y = Math.max(0, Math.min(this.player.y, SETTINGS.GAME_HEIGHT - this.player.height));

      this.player.updateElementPosition();
    }

    // Reposition enemy formation to stay centered
    if (this.entityManager.enemyFormation) {
      const formation = this.entityManager.enemyFormation;
      const formationWidth = formation.cols * SETTINGS.ENEMY_SPACING_X;
      formation.formationX = (SETTINGS.GAME_WIDTH - formationWidth) / 2;

      formation.updateEnemyPositions();
    }
  }
}