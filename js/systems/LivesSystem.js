export class LivesSystem {
  constructor() {
    this.lives = 3;
    this.livesDisplay = null;
  }

  createLivesDisplay() {
    this.livesDisplay = document.createElement("div");
    this.livesDisplay.id = "lives-display";
    this.livesDisplay.className = "hud-item";
    const hudLeft = document.getElementById("hud-left");
    hudLeft.appendChild(this.livesDisplay);
  }

  updateLivesDisplay() {
    this.lives--;
    if (this.livesDisplay) {
      this.livesDisplay.textContent = `Lives: ${this.lives}`;
    }
    return this.lives;
  }
  
  getLives() {
    return this.lives;
  }
}