import { Bullet } from "../entities/Bullet.js";
import { SETTINGS } from "../config/Settings.js";
import { EnemyFormation } from "../systems/EnemyFormation.js";

export class EntityManager {
  constructor(scoreSystem, levelSystem) {
    this.bullets = [];
    this.enemyFormation = null;
    this.scoreSystem = scoreSystem;
    this.levelSystem = levelSystem;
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

    this.checkCollisions();

    if (this.enemyFormation) {
      this.enemyFormation.update(deltaTime);
      this.enemyFormation.removeDeadEnemies();

      if (this.enemyFormation.getEnemies().length === 0) {
        this.enemyFormation.destroy();
        this.enemyFormation = null;
        this.levelSystem.updateLevel();

        if (SETTINGS.WIN_LEVELS == this.levelSystem.getLevel()) {
          // TODO: Dispaly win
          console.log("You Win!")
        } else {
          this.createEnemyFormation();
        }
      }
    }
  }

  getEnemies() {
    if (this.enemyFormation) {
      return this.enemyFormation.getEnemies();
    }
    return [];
  }

  checkCollision(bulletArea, entitieArea) {
    return (
      bulletArea.right > entitieArea.left &&
      bulletArea.left < entitieArea.right &&
      bulletArea.bottom > entitieArea.top &&
      bulletArea.top < entitieArea.bottom
    );
  }

  checkCollisions() {
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const bullet = this.bullets[i];

      // Get player bullets
      if (bullet.playerBullet) {
        const bulletArea = bullet.getPosition();

        const enemies = this.getEnemies();
        for (const enemy of enemies) {
          const enemyArea = enemy.getPosition();
          // Check if its a hit
          if (this.checkCollision(bulletArea, enemyArea)) {
            bullet.clearBullit = true;
            enemy.isDead = true;
            this.scoreSystem.updateScore();
            break;
          }
        }
      }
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
