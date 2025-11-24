import { SETTINGS } from "../config/Settings.js";
export class ScoreSystem {
  constructor() {
    this.scoreDisplay;
    this.scoreValue = 0;
  }

  createScoreDisplay() {
    this.scoreDisplay = document.createElement("div");
    this.scoreDisplay.id = "score-counter";
    this.scoreDisplay.style.cssText = `
    position: fixed;
    top: 10px;
    left: 50%; 
    transform: translateX(-50%);    
    color: white;
    font-family: monospace;
    font-size: 20px;
    padding: 5px 10px;
    border-radius: 3px;
    z-index: 9999;
  `;
    this.scoreDisplay.innerHTML = `
    Score: ${this.scoreValue} <br>`;
    document.body.appendChild(this.scoreDisplay);
  }

  updateScore() {
    this.scoreValue += SETTINGS.ENEMY_1_SCORE_VALUE;

    if (this.scoreDisplay) {
      this.scoreDisplay.innerHTML = `Score: ${this.scoreValue} <br>`;
    }

    return this.scoreValue;
  }

  destroy() {
    if (this.scoreDisplay && this.scoreDisplay.parentNode) {
      this.scoreDisplay.parentNode.removeChild(this.scoreDisplay);
    }
  }
}
