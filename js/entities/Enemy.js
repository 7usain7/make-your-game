import { SETTINGS } from "../config/Settings.js";

export class Enemy {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 40;
    this.height = 30;
    this.isDead = false;
    
    this.element = this.createElement();
    document.getElementById("game-container").appendChild(this.element);
  }

  createElement() {
    const div = document.createElement("div");
    div.className = "enemy";
    
    div.style.cssText = `
      position: absolute;
      width: ${this.width}px;
      height: ${this.height}px;
      background-color: #ff0000;
      border-radius: 5px;
      box-shadow: 0 0 10px #ff0000;
    `;
    
    this.updateElementPosition(div);
    
    return div;
  }

  updateElementPosition(element = this.element) {
    element.style.transform = `translate(${this.x}px, ${this.y}px)`;
  }

  updatePosition(newX, newY) {
    this.x = newX;
    this.y = newY;
    this.updateElementPosition();
  }

  getPosition() {
    return {
      left: this.x,
      right: this.x + this.width,
      top: this.y,
      bottom: this.y + this.height
    };
  }

  destroy() {
    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }
  }
}