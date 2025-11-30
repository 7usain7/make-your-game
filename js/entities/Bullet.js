export class Bullet {
  constructor(x, y, velocityY, playerBullet = true) {
    this.x = x;
    this.y = y;
    this.velocityY = velocityY;
    this.playerBullet = playerBullet;
    this.width = 4;
    this.height = 15;
    this.clearBullit = false;
    
    this.element = this.createElement();
    
    const container = document.getElementById('entities-container') || document.getElementById('game-container');
    container.appendChild(this.element);
  }

  createElement() {
    const div = document.createElement('div');
    const color = this.playerBullet ? '#fff' : '#ff0000';
    
    div.style.cssText = `
      position: absolute;
      width: ${this.width}px;
      height: ${this.height}px;
      background-color: ${color};
      border-radius: 2px;
      box-shadow: 0 0 5px ${color};
    `;
    
    this.updateElementPosition(div);
    
    return div;
  }

  updateElementPosition(element = this.element) {
    element.style.transform = `translate(${this.x}px, ${this.y}px)`;
  }

  update(deltaTime, gameHeight) {
    this.y += this.velocityY * deltaTime;
    
    // Check if off-screen
    if (this.y < -this.height || this.y > gameHeight) {
      this.clearBullit = true;
      return;
    }
    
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
    // Remove from DOM
    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }
  }
}