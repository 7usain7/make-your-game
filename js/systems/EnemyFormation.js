import { SETTINGS } from "../config/Settings.js";
import { Enemy } from "../entities/Enemy.js";

export class EnemyFormation {
  constructor(level) {
    this.enemies = [];
    this.direction = 1;
    this.speed = SETTINGS.ENEMY_SPEED;
    this.formationX = 0;
    this.formationY = 100; // staring y position
    this.rows = SETTINGS.ENEMY_ROWS + (level - 1) * 2;
    this.cols = SETTINGS.ENEMY_COLS + (level - 1) * 2;
    
    // Create single container for all enemies
    this.container = this.createContainer();
    
    this.createFormation();
  }

  createContainer() {
    const container = document.createElement("div");
    container.id = "enemies-layer";
    container.style.cssText = `
      position: absolute;
      width: 100%;
      height: 100%;
      top: 0;
      left: 0;
    `;
    
    document.getElementById("game-container").appendChild(container);
    return container;
  }

  createFormation() {
    // Calculate starting X to center the formation
    const formationWidth = this.cols * SETTINGS.ENEMY_SPACING_X;
    this.formationX = (SETTINGS.GAME_WIDTH - formationWidth) / 2;

    // Create grid of enemies
    for (let row = 0; row < this.rows; row++) {
      this.enemies[row] = [];
      
      for (let col = 0; col < this.cols; col++) {
        // Calculate enemy position relative to formation
        const x = this.formationX + col * SETTINGS.ENEMY_SPACING_X;
        const y = this.formationY + row * SETTINGS.ENEMY_SPACING_Y;

        const enemy = new Enemy(x, y);
        enemy.element = enemy.createElement();
        
        // Append to container instead of game-container
        this.container.appendChild(enemy.element);
        
        this.enemies[row][col] = enemy;
      }
    }
  }

  update(deltaTime) {
    // Move the entire formation horizontally
    this.formationX += this.speed * this.direction * deltaTime;

    // Check if formation hit screen edge
    const formationWidth = this.cols * SETTINGS.ENEMY_SPACING_X;
    const leftEdge = this.formationX;
    const rightEdge = this.formationX + formationWidth;

    let shouldDrop = false;

    if (leftEdge <= 0 && this.direction === -1) {
      this.direction = 1;
      shouldDrop = true;
    }

    if (rightEdge >= SETTINGS.GAME_WIDTH && this.direction === 1) {
      this.direction = -1;
      shouldDrop = true;
    }

    if (shouldDrop) {
      this.formationY += SETTINGS.ENEMY_DROP_DISTANCE;
    }

    // Update all individual enemy positions
    this.updateEnemyPositions();
  }

  updateEnemyPositions() {
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        const enemy = this.enemies[row][col];

        if (enemy && !enemy.isDead) {
          // Calculate new position relative to formation
          const x = this.formationX + col * SETTINGS.ENEMY_SPACING_X;
          const y = this.formationY + row * SETTINGS.ENEMY_SPACING_Y;

          enemy.updatePosition(x, y);
        }
      }
    }
  }

  getEnemies() {
    return this.enemies.flat().filter((enemy) => enemy && !enemy.isDead);
  }

  removeDeadEnemies() {
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        const enemy = this.enemies[row][col];
        if (enemy && enemy.isDead) {
          enemy.destroy();
          this.enemies[row][col] = null;
        }
      }
    }
  }

  // Clear all enemies
  destroy() {
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        const enemy = this.enemies[row][col];
        if (enemy) {
          enemy.destroy();
        }
      }
    }
    this.enemies = [];
    
    // Remove container
    if (this.container && this.container.parentNode) {
      this.container.parentNode.removeChild(this.container);
    }
  }
}