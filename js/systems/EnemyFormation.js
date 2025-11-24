import { SETTINGS } from "../config/Settings.js";
import { Enemy } from "../entities/Enemy.js";
export class EnemyFormation {
  constructor() {
    this.enemies = [];
    this.direction = 1;
    this.speed = SETTINGS.ENEMY_SPEED;
    this.formationX = 0;
    this.formationY = 100; // staring y position

    this.createFormation();
  }

  createFormation() {
    // Calculate starting X to center the formation
    const formationWidth = SETTINGS.ENEMY_COLS * SETTINGS.ENEMY_SPACING_X;
    this.formationX = (SETTINGS.GAME_WIDTH - formationWidth) / 2;

    // Create grid of enemies
    for (let row = 0; row < SETTINGS.ENEMY_ROWS; row++) {
      for (let col = 0; col < SETTINGS.ENEMY_COLS; col++) {
        // Calculate enemy position relative to formation
        const x = this.formationX + col * SETTINGS.ENEMY_SPACING_X;
        const y = this.formationY + row * SETTINGS.ENEMY_SPACING_Y;

        const enemy = new Enemy(x, y);
        this.enemies.push(enemy);
      }
    }
  }

  update(deltaTime) {
    // Move the entire formation horizontally
    this.formationX += this.speed * this.direction * deltaTime;

    // Check if formation hit screen edge
    const formationWidth = SETTINGS.ENEMY_COLS * SETTINGS.ENEMY_SPACING_X;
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
    // Update each enemy position based on formation position
    let index = 0;

    for (let row = 0; row < SETTINGS.ENEMY_ROWS; row++) {
      for (let col = 0; col < SETTINGS.ENEMY_COLS; col++) {
        if (index >= this.enemies.length) break;

        const enemy = this.enemies[index];

        if (!enemy.isDead) {
          // Calculate new position relative to formation
          const x = this.formationX + col * SETTINGS.ENEMY_SPACING_X;
          const y = this.formationY + row * SETTINGS.ENEMY_SPACING_Y;

          enemy.updatePosition(x, y);
        }

        index++;
      }
    }
  }

  getEnemies() {
    return this.enemies.filter((enemy) => !enemy.isDead);
  }

  removeDeadEnemies() {
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      if (this.enemies[i].isDead) {
        this.enemies[i].destroy();
      }
    }
  }

  // Clear all enemies
  destroy() {
    for (const enemy of this.enemies) {
      enemy.destroy();
    }
    this.enemies = [];
  }
}
