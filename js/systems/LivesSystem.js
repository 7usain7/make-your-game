import { SETTINGS } from "../config/Settings.js";
export class LivesSystem {
  constructor() {
    this.lives = SETTINGS.PLAYER_LIVES;
    this.livesDisplay = null;
  }

  createLivesDisplay() {
    this.livesDisplay = document.createElement("div");
    this.livesDisplay.id = "lives-display";
    this.livesDisplay.className = "hud-item";
    this.livesDisplay.textContent = `Lives: ${this.lives}`;
    const hudLeft = document.getElementById("hud-left");
    hudLeft.appendChild(this.livesDisplay);
  }

  updateLivesDisplay(loseLife = 1) {
    this.lives -= loseLife;
    if (this.livesDisplay) {
      this.livesDisplay.textContent = `Lives: ${this.lives}`;
    }
    return this.lives;
  }

  getLives() {
    return this.lives;
  }

  resetLives() {
    this.lives = SETTINGS.PLAYER_LIVES+1;
    this.updateLivesDisplay();
  }
}