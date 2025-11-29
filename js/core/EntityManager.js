import { Bullet } from "../entities/Bullet.js";
import { SETTINGS } from "../config/Settings.js";
import { EnemyFormation } from "../systems/EnemyFormation.js";

export class EntityManager {
  constructor(scoreSystem, levelSystem, livesSystem, soundManager) {
    this.bullets = [];
    this.enemyFormation = null;
    this.scoreSystem = scoreSystem;
    this.levelSystem = levelSystem;
    this.livesSystem = livesSystem;
    this.player = null;
    this.enemyShootTimer = 0;
    this.baseEnemyShootInterval = SETTINGS.ENEMY_FIRE_INTERVAL / 1000;
    this.onGameOver = null;
    this.soundManager = soundManager;
  }

  setPlayer(player) {
    this.player = player;
  }

  setGameOverCallback(callback) {
    this.onGameOver = callback;
  }

  setWinCallback(callback) {
    this.onWin = callback;
  }

  createplayerBullet(x, y) {
    const bullet = new Bullet(x, y, -SETTINGS.BULLET_SPEED, true);
    this.bullets.push(bullet);
  }

  createEnemyBullet(x, y) {
    const bullet = new Bullet(x, y, SETTINGS.ENEMY_BULLET_SPEED, false);
    this.bullets.push(bullet);
  }

  createEnemyFormation(level) {
    this.enemyFormation = new EnemyFormation(level);
  }

  shootRandomEnemy() {
    if (!this.enemyFormation) {
      return;
    }

    const enemies = this.enemyFormation.getEnemies();
    if (enemies.length === 0) return;

    // Select a random enemy
    const randomIndex = Math.floor(Math.random() * enemies.length);
    const enemy = enemies[randomIndex];

    // Get enemy position and shoot from center bottom
    const enemyPos = enemy.getPosition();
    const bulletX = enemyPos.left + (enemyPos.right - enemyPos.left) / 2;
    const bulletY = enemyPos.bottom;

    this.createEnemyBullet(bulletX, bulletY);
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

    // Enemy shooting logic
    if (this.enemyFormation && this.enemyFormation.getEnemies().length > 0) {
      this.enemyShootTimer += deltaTime;

      // Calculate the current interval based on the level
      const currentLevel = this.levelSystem.getLevel();
      const dynamicInterval = this.baseEnemyShootInterval / currentLevel;

      if (this.enemyShootTimer >= dynamicInterval) {
        this.shootRandomEnemy();
        this.enemyShootTimer = 0;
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
          this.levelSystem.setLevel(this.levelSystem.getLevel() - 1);
          this.onWin();
        } else {
          this.createEnemyFormation(this.levelSystem.getLevel());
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

  checkCollision(bulletArea, entityArea) {
    return (
      bulletArea.right > entityArea.left &&
      bulletArea.left < entityArea.right &&
      bulletArea.bottom > entityArea.top &&
      bulletArea.top < entityArea.bottom
    );
  }

  checkCollisions() {
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const bullet = this.bullets[i];
      const bulletArea = bullet.getPosition();

      // Player bullets hitting enemies
      if (bullet.playerBullet) {
        const enemies = this.getEnemies();
        for (const enemy of enemies) {
          const enemyArea = enemy.getPosition();
          // Check if it's a hit
          if (this.checkCollision(bulletArea, enemyArea)) {
            bullet.clearBullit = true;
            enemy.isDead = true;
            if (this.soundManager) this.soundManager.playSound('hit');
            this.scoreSystem.updateScore();
            break;
          }
        }
      }
      // Enemy bullets hitting player
      else {
        if (this.player) {
          const playerArea = this.player.getPosition();
          if (this.checkCollision(bulletArea, playerArea)) {
            bullet.clearBullit = true;
            if (this.soundManager) this.soundManager.playSound('playerHit');
            this.livesSystem.updateLivesDisplay(1);
            if (this.livesSystem && this.livesSystem.getLives() === 0) {
              if (this.onGameOver) {
                this.onGameOver();
              }
            }
            break;
          }
        }
      }
    }

    for (const enemy of this.getEnemies()) {
      const enemyArea = enemy.getPosition();
      if (this.checkCollision(enemyArea, this.player.getPosition())) {
        // Enemy collided with player
        if (this.soundManager) this.soundManager.playSound('playerHit');
        this.livesSystem.updateLivesDisplay(this.livesSystem.getLives());
        if (this.livesSystem && this.livesSystem.getLives() === 0) {
          if (this.onGameOver) {
            this.onGameOver();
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