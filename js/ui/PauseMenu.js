export class PauseMenu {
  constructor(resumeCallback, restartCallback, quitCallback) {
    this.resumeCallback = resumeCallback;
    this.restartCallback = restartCallback;
    this.quitCallback = quitCallback;
    this.menuContainer = null;
  }

  show() {
    if (this.menuContainer) return;

    this.menuContainer = document.createElement("div");
    this.menuContainer.id = "pause-menu-container";


    const title = document.createElement("h1");
    title.innerText = "PAUSED";
    this.menuContainer.appendChild(title);

    const buttonContainer = document.createElement("div");
    buttonContainer.id = "pause-menu-buttons";

    const resumeButton = this.createButton("Resume", "#00ff00", () => {
      this.hide();
      this.resumeCallback();
    });
    buttonContainer.appendChild(resumeButton);

    const restartButton = this.createButton("Restart", "#ffaa00", () => {
      this.hide();
      this.restartCallback();
    });
    buttonContainer.appendChild(restartButton);

    const quitButton = this.createButton("Quit to Menu", "#ff0000", () => {
      this.hide();
      this.quitCallback();
    });
    buttonContainer.appendChild(quitButton);

    this.menuContainer.appendChild(buttonContainer);
    document.body.appendChild(this.menuContainer);
  }

  hide() {
    if (this.menuContainer && this.menuContainer.parentNode) {
      document.body.removeChild(this.menuContainer);
      this.menuContainer = null;
    }
  }

  createButton(text, color, onClick) {
    const button = document.createElement("button");
    button.innerText = text;
    button.style.backgroundColor = color;
    
    button.onmouseover = () => {
      button.style.transform = "scale(1.1)";
      button.style.boxShadow = `0 0 20px ${color}`;
    };
    
    button.onmouseout = () => {
      button.style.transform = "scale(1)";
      button.style.boxShadow = "none";
    };
    
    button.onclick = onClick;
    
    return button;
  }
}