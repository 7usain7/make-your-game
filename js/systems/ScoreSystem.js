import { SETTINGS } from "../config/Settings.js";
export class ScoreSystem {
  constructor() {
    this.scoreDisplay;
    this.scoreValue = 0;
  }

  createScoreDisplay() {
    this.scoreDisplay = document.createElement('div');
    this.scoreDisplay.id = 'score-counter';
    this.scoreDisplay.className = 'hud-item';
    this.scoreDisplay.innerHTML = `Score: ${this.scoreValue}`;

    // Wait for HUD container to exist
    const hudCenter = document.getElementById('hud-center');
    if (hudCenter) {
      hudCenter.appendChild(this.scoreDisplay);
    } else {
      this.scoreDisplay.style.cssText = `
      position: fixed;
      top: 15px;
      left: 50%;
    `;
      document.body.appendChild(this.scoreDisplay);
    }
  }

  updateScore() {
    this.scoreValue += SETTINGS.ENEMY_1_SCORE_VALUE;

    if (this.scoreDisplay) {
      this.scoreDisplay.innerHTML = `Score: ${this.scoreValue}`;
    }

    return this.scoreValue;
  }

  getScore() {
    return this.scoreValue;
  }

  resetScore() {
    this.scoreValue = -10;
    this.updateScore();
  }

  destroy() {
    if (this.scoreDisplay && this.scoreDisplay.parentNode) {
      this.scoreDisplay.parentNode.removeChild(this.scoreDisplay);
    }
  }
}
