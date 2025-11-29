export class LevelSystem {
  constructor() {
    this.LevelDisplay;
    this.level = 1;
  }

  createLevelDisplay() {
    this.LevelDisplay = document.createElement('div');
    this.LevelDisplay.id = 'level-counter';
    this.LevelDisplay.className = 'hud-item';
    this.LevelDisplay.innerHTML = `Level: ${this.level}`;

    // Wait for HUD container to exist
    const hudLeft = document.getElementById('hud-left');
    if (hudLeft) {
      hudLeft.appendChild(this.LevelDisplay);
    } else {
      this.LevelDisplay.style.cssText = `
      position: fixed;
      top: 15px;
      left: 20px;
      z-index: 9999;
    `;
      document.body.appendChild(this.LevelDisplay);
    }
  }

  getLevel() {
    return this.level;
  }

  updateLevel() {
    this.level += 1;

    if (this.LevelDisplay) {
      this.LevelDisplay.innerHTML = `Level: ${this.level}`;
    }

    return this.level;
  }

  setLevel(number) {
    this.level = number;
        if (this.LevelDisplay) {
      this.LevelDisplay.innerHTML = `Level: ${this.level}`;
    }
    return this.level;    
  }

  resetLevel() {
    this.level = 0;
    this.updateLevel();
  }

  destroy() {
    if (this.LevelDisplay && this.LevelDisplay.parentNode) {
      this.LevelDisplay.parentNode.removeChild(this.LevelDisplay);
    }
  }
}
