import { Game } from './core/Game.js';
import { MainMenu } from './ui/MainMenu.js';

// Wait for page to fully load
document.addEventListener('DOMContentLoaded', () => {
  let game = null;

  const mainMenu = new MainMenu(async () => {
    game = new Game();
    await game.initSounds(); 
    game.start();
  });
});