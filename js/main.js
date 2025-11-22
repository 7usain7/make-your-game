import { Game } from './core/Game.js';

// Wait for page to fully load
document.addEventListener('DOMContentLoaded', () => {
  const game = new Game();
  
  game.start();
});