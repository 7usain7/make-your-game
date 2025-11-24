import { Bullet } from "../entities/Bullet.js";
import { SETTINGS } from "../config/Settings.js";
import { EnemyFormation } from "../systems/EnemyFormation.js";

export class EntityManager {
  constructor() {
    this.bullets = [];
    this.enemyFormation = null;
  }

  createplayerBullet(x, y) {
    const bullet = new Bullet(x, y, -SETTINGS.BULLET_SPEED, true);
    this.bullets.push(bullet);
  }

  createEnemyFormation() {
    this.enemyFormation = new EnemyFormation();
  }

  update(deltaTime) {
    // Update all bullets
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const bullet = this.bullets[i];

      bullet.update(deltaTime, SETTINGS.GAME_HEIGHT);

      // Remove dead bullets
      if (bullet.clearBullit) {
        bullet.destroy();
        this.bullets.splice(i, 1);
      }
    }

    if (this.enemyFormation) {
      this.enemyFormation.update(deltaTime);
    }
  }

  destroy() {
    // Destroy all bullets
    for (const bullet of this.bullets) {
      bullet.destroy();
    }
    this.bullets = [];

    if (this.enemyFormation) {
      this.enemyFormation.destroy();
      this.enemyFormation = null;
    }
  }
}
