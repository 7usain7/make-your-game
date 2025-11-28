export class MainMenu {
  constructor(startGameCallback) {
    this.startGameCallback = startGameCallback;
    this.createMainMenu();
  }

  createMainMenu() {
    // Create main menu container
    this.menuContainer = document.createElement("div");
    this.menuContainer.id = "main-menu-container";
    this.menuContainer.className = "main-menu-container";


    const title = document.createElement("h1");
    title.innerText = "SPACE INVADERS";
    this.menuContainer.appendChild(title);


    const description = document.createElement("p");
    description.innerText = `Defend Earth from waves of alien invaders!
                            Use arrow keys to move and spacebar to shoot.   
                            Enemies get faster with each level. Good luck!`;
    this.menuContainer.appendChild(description);
    

    const startButton = document.createElement("button");
    startButton.innerText = "Start Game";

    startButton.onmouseover = () => {
      startButton.style.backgroundColor = "#00cc00";
      startButton.style.transform = "scale(1.1)";
    };
    startButton.onmouseout = () => {
      startButton.style.backgroundColor = "#00ff00";
      startButton.style.transform = "scale(1)";
    };
    startButton.onclick = () => this.startGame();
    this.menuContainer.appendChild(startButton);

    document.body.appendChild(this.menuContainer);
  }

  startGame() {
    document.body.removeChild(this.menuContainer);
    this.startGameCallback();
  }
}