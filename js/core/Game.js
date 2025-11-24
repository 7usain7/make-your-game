import { SETTINGS } from "../config/Settings.js";
import { FPSCounter } from "../utils/FPS.js";
import { InputHandler } from "./InputHandler.js";
import { Player } from "../entities/Player.js";
import { EntityManager } from "./EntityManager.js";
import { ScoreSystem } from "../systems/ScoreSystem.js";
import { LevelSystem } from "../systems/LevelSystem.js";

export class Game {
  constructor() {
    this.isRunning = false;
    this.isPaused = false;
    this.lastTimestamp = 0;
    this.deltaTime = 0; // Time since last frame
    this.fpsCounter = new FPSCounter();
    this.gameContainer = document.getElementById("game-container");
    this.inputHandler = new InputHandler();
    this.player = null;

    this.scoreSystem = new ScoreSystem();
    this.scoreSystem.createScoreDisplay();
    this.levelSystem = new LevelSystem();
    this.levelSystem.createLevelDisplay();
    this.entityManager = new EntityManager(this.scoreSystem, this.levelSystem);
    this.createFPSDisplay();
  }

  createFPSDisplay() {
    this.fpsDisplay = document.createElement("div");
    this.fpsDisplay.id = "fps-counter";
    this.fpsDisplay.style.cssText = `
      position: fixed;
      top: 10px;
      right: 10px;
      color: lime;
      font-family: monospace;
      font-size: 16px;
      background: rgba(0,0,0,0.7);
      padding: 5px 10px;
      border-radius: 3px;
      z-index: 9999;
    `;
    document.body.appendChild(this.fpsDisplay);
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
    this.fpsDisplay.innerHTML = `
      FPS: ${fps}<br>`;
  }

  start() {
    if (this.isRunning) return;

    this.isRunning = true;
    this.isPaused = false;
    this.lastTimestamp = 0;

    const playerX = SETTINGS.GAME_WIDTH / 2 - 20;
    const playerY = SETTINGS.GAME_HEIGHT - 60;
    this.player = new Player(playerX, playerY, SETTINGS.PLAYER_SPEED);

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

    if (this.player) {
      this.player.destroy();
    }
    if (this.inputHandler) {
      this.inputHandler.destroy();
    }

    this.entityManager.destroy();

    console.log("Game stopped"); // TODO:
  }
}
