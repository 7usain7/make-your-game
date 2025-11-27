import { SETTINGS } from "../config/Settings.js";
import { FPSCounter } from "../utils/FPS.js";
import { InputHandler } from "./InputHandler.js";
import { Player } from "../entities/Player.js";
import { EntityManager } from "./EntityManager.js";
import { ScoreSystem } from "../systems/ScoreSystem.js";
import { LevelSystem } from "../systems/LevelSystem.js";
import { LivesSystem } from "../systems/LivesSystem.js";
import { Timer } from "../systems/Timer.js";

export class Game {
  constructor() {
    this.isRunning = false;
    this.isPaused = false;
    this.lastTimestamp = 0;
    this.deltaTime = 0;
    this.fpsCounter = new FPSCounter();
    this.gameContainer = document.getElementById("game-container");
    this.inputHandler = new InputHandler();
    this.player = null;

    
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

    this.entityManager = new EntityManager(this.scoreSystem, this.levelSystem, this.LivesSystem);

    this.entityManager.setGameOverCallback(() => this.gameOver());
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

      // Check if spacebar pressed AND player can shoot
      if (this.inputHandler.isKeyPressed(" ") && this.player.canShoot()) {
        if (this.player.shoot()) {
          const spawnPos = this.player.getBulletSpawnPosition();
          this.entityManager.createplayerBullet(spawnPos.x, spawnPos.y);
        }
      }
    }
    this.entityManager.update(deltaTime);
  }

  render() {}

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

    this.entityManager.createEnemyFormation();

    // Start the game loop
    this.gameLoop(0);
  }

  pause() {
    this.isPaused = true;
    console.log("Game paused"); // TODO:
  }

  resume() {
    this.isPaused = false;
    this.lastTimestamp = 0; // Reset to avoid time jump
    console.log("Game resumed"); // TODO:
  }

  stop() {
    this.isRunning = false;
    if (this.animationID) {
      cancelAnimationFrame(this.animationID);
    }
    this.Timer.pause();

    // if (this.player) {
    //   this.player.destroy();
    // }
    // if (this.inputHandler) {
    //   this.inputHandler.destroy();
    // }

    // this.entityManager.destroy();

    console.log("Game stopped"); // TODO:
  }

    gameOver() {
    console.log("GAME OVER! Final Score:", this.scoreSystem.getScore());
    this.stop();
    const gameOverOverlay = document.createElement("div");
    gameOverOverlay.id = "game-over-overlay";
    gameOverOverlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.8);
      color: white;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      font-size: 48px;
      z-index: 10000;
    `;
    gameOverOverlay.innerHTML = `
      <div>GAME OVER</div>
      <div style="font-size:24px; margin-top:20px;">Final Score: ${this.scoreSystem.getScore()}</div>
      <div style="font-size:24px; margin-top:20px;">Time Elapsed: ${this.Timer.getTime()}s</div>
    `;

    document.body.appendChild(gameOverOverlay);
  }
}
