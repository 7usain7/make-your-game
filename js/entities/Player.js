import { SETTINGS } from "../config/Settings.js";

export class Player {
  constructor(x, y, speed) {
    this.x = x;
    this.y = y;
    this.speed = speed;
    this.width = 40;
    this.height = 30;
    this.shootCoolDown = 0;
    
    this.element = this.createElement();
    
    document.getElementById('game-container').appendChild(this.element);
  }

  createElement() {
    const div = document.createElement('div');
    div.className = 'player';
    
    div.style.cssText = `
      position: absolute;
      width: ${this.width}px;
      height: ${this.height}px;
      background-color: #00ff00;
      border-radius: 5px 5px 0 0;
    `;
    
    // Set initial position
    this.updateElementPosition(div);
    
    return div;
  }

  updateElementPosition(element = this.element) {
    element.style.transform = `translate(${this.x}px, ${this.y}px)`;
  }

  update(deltaTime, inputHandler, gameWidth) {
    let moved = false;
    
    // Make the speed the same for any FPS
    if (inputHandler.isKeyPressed('ArrowLeft') || (inputHandler.isKeyPressed('a'))) {
      this.x -= this.speed * deltaTime;
      moved = true;
    }
    
    if (inputHandler.isKeyPressed('ArrowRight') || (inputHandler.isKeyPressed('d'))) {
      this.x += this.speed * deltaTime;
      moved = true;
    }
    
    // Keeps player on screen
    this.x = Math.max(0, Math.min(this.x, gameWidth - this.width));

    // Decrease shot cooldown timer every frame
    if (this.shootCoolDown > 0) {
      this.shootCoolDown -= deltaTime;
    }
    
    // Only update DOM if player moved
    if (moved) {
      this.updateElementPosition();
    }
  }

  canShoot() {
    return this.shootCoolDown <= 0;
  }

  shoot() {
    if (!this.canShoot()) {
      return false;
    }

    this.shootCoolDown = SETTINGS.PLAYER_FIRE_COOLDOWN;
    
    return true;
  }

  getBulletSpawnPosition() {
    return {
      x: this.x + (this.width / 2) - 2,
      y: this.y
    };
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
    // removeChild: remove element from DOM
    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }
  }
}