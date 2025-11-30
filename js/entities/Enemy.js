export class Enemy {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 40;
    this.height = 30;
    this.isDead = false;
    this.element = null; // Will be created by formation
  }

  createElement() {
    const div = document.createElement("div");
    div.className = "enemy";

    div.style.cssText = `
      position: absolute;
      width: ${this.width}px;
      height: ${this.height}px;
      left: ${this.x}px;
      top: ${this.y}px;
    `;

    return div;
  }

  updatePosition(newX, newY) {
    this.x = newX;
    this.y = newY;
    if (this.element) {
      this.element.style.left = `${this.x}px`;
      this.element.style.top = `${this.y}px`;
    }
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
      this.element = null;
    }
  }
}