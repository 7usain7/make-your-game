export class PauseMenu {
  constructor(resumeCallback, restartCallback, quitCallback) {
    this.resumeCallback = resumeCallback;
    this.restartCallback = restartCallback;
    this.quitCallback = quitCallback;
    this.menuContainer = null;
    this.isVisible = false;
    
    this.createMenuOnce();
  }

  createMenuOnce() {
    this.menuContainer = document.createElement("div");
    this.menuContainer.id = "pause-menu-container";
    
    this.menuContainer.style.display = "none";
    this.menuContainer.style.opacity = "0";

    const title = document.createElement("h1");
    title.innerText = "PAUSED";
    this.menuContainer.appendChild(title);

    const buttonContainer = document.createElement("div");
    buttonContainer.id = "pause-menu-buttons";

    const resumeButton = this.createButton("Resume", "#00ff00", () => {
      this.hide();
    });
    buttonContainer.appendChild(resumeButton);

    const restartButton = this.createButton("Restart", "#ffaa00", () => {
      this.hide();
      // Defer callback to prevent blocking
      requestAnimationFrame(() => this.restartCallback());
    });
    buttonContainer.appendChild(restartButton);

    const quitButton = this.createButton("Quit to Menu", "#ff0000", () => {
      this.hide();
      requestAnimationFrame(() => this.quitCallback());
    });
    buttonContainer.appendChild(quitButton);

    this.menuContainer.appendChild(buttonContainer);
    
    document.body.appendChild(this.menuContainer);
  }

  show() {
    if (this.isVisible) return;
    this.isVisible = true;

    requestAnimationFrame(() => {
      this.menuContainer.style.display = "flex";
      
      requestAnimationFrame(() => {
        this.menuContainer.style.opacity = "1";
      });
    });
  }

  hide() {
    if (!this.isVisible) return;
    this.isVisible = false;

    this.menuContainer.style.opacity = "0";
    
    this.menuContainer.style.display = "none";
    
    if (this.resumeCallback) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          this.resumeCallback();
        });
      });
    }
  
  }

  createButton(text, color, onClick) {
    const button = document.createElement("button");
    button.innerText = text;
    button.style.backgroundColor = color;
    
    button.onmouseover = () => {
      button.style.boxShadow = `0 0 20px ${color}`;
    };
    
    button.onmouseout = () => {
      button.style.boxShadow = "none";
    };
    
    button.onclick = onClick;
    
    return button;
  }
}