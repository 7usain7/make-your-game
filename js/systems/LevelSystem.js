export class LevelSystem {
  constructor() {
    this.LevelDisplay;
    this.level = 1;
  }

  createLevelDisplay() {
    this.LevelDisplay = document.createElement("div");
    this.LevelDisplay.id = "level-counter";
    this.LevelDisplay.style.cssText = `
    position: fixed;
    top: 10px;
    left: 40%; 
    transform: translateX(-40%);    
    color: white;
    font-family: monospace;
    font-size: 20px;
    padding: 5px 10px;
    border-radius: 3px;
    z-index: 9999;
  `;
    this.LevelDisplay.innerHTML = `
    Level: ${this.level} <br>`;
    document.body.appendChild(this.LevelDisplay);
  }

  getLevel() {
    return this.level;
  }

  updateLevel() {
    this.level += 1;

    if (this.LevelDisplay) {
      this.LevelDisplay.innerHTML = `Level: ${this.level} <br>`;
    }

    return this.level;
  }

  destroy() {
    if (this.LevelDisplay && this.LevelDisplay.parentNode) {
      this.LevelDisplay.parentNode.removeChild(this.LevelDisplay);
    }
  }
}
