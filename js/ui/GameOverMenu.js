export class GameOverMenu {
  constructor(restartCallback, quitCallback) {
    this.restartCallback = restartCallback;
    this.quitCallback = quitCallback;
  }

  showGameOver(score, time) {
    const overlay = document.createElement("div");
    overlay.id = "game-over-overlay";

    const title = document.createElement("h1");
    title.innerText = "GAME OVER";
    overlay.appendChild(title);

    const scoreText = document.createElement("div");
    scoreText.className = "score-text";
    scoreText.innerText = `Final Score: ${score}`;
    overlay.appendChild(scoreText);

    const timeText = document.createElement("div");
    timeText.className = "time-text";
    timeText.innerText = `Time Survived: ${time}s`;
    overlay.appendChild(timeText);

    const buttonContainer = document.createElement("div");
    buttonContainer.className = "menu-button-container";

    const restartButton = document.createElement("button");
    restartButton.className = "menu-button restart-btn";
    restartButton.innerText = "Restart";

    restartButton.onmouseover = () => {
      restartButton.style.backgroundColor = "#00cc00";
    }
    restartButton.onmouseout = () => {
      restartButton.style.backgroundColor = "#00ff00";
    }

    restartButton.onclick = () => {
      document.body.removeChild(overlay);
      this.restartCallback();
    };
    buttonContainer.appendChild(restartButton);

    const quitButton = document.createElement("button");
    quitButton.className = "menu-button quit-btn";
    quitButton.innerText = "Quit to Menu";

    quitButton.onmouseover = () => {
      quitButton.style.backgroundColor = "#cc0000";
    }
    quitButton.onmouseout = () => {
      quitButton.style.backgroundColor = "#ff0000";
    }

    quitButton.onclick = () => {
      document.body.removeChild(overlay);
      this.quitCallback();
    };
    buttonContainer.appendChild(quitButton);

    overlay.appendChild(buttonContainer);
    document.body.appendChild(overlay);
  }

  showWin(score, time) {
    const overlay = document.createElement("div");
    overlay.id = "win-overlay";

    const title = document.createElement("h1");
    title.innerText = "YOU WIN!";
    overlay.appendChild(title);

    const scoreText = document.createElement("div");
    scoreText.className = "score-text";
    scoreText.innerText = `Final Score: ${score}`;
    overlay.appendChild(scoreText);

    const timeText = document.createElement("div");
    timeText.className = "time-text";
    timeText.innerText = `Time Elapsed: ${time}s`;
    overlay.appendChild(timeText);

    const congratsText = document.createElement("div");
    congratsText.className = "congrats-text";
    congratsText.innerText = "Congratulations on completing all levels!";
    overlay.appendChild(congratsText);

    const buttonContainer = document.createElement("div");
    buttonContainer.className = "menu-button-container";

    const restartButton = document.createElement("button");
    restartButton.className = "menu-button restart-btn";
    restartButton.innerText = "Play Again";

    restartButton.onmouseover = () => {
      restartButton.style.backgroundColor = "#00cc00";
    }
    restartButton.onmouseout = () => {
      restartButton.style.backgroundColor = "#00ff00";
    }

    restartButton.onclick = () => {
      document.body.removeChild(overlay);
      this.restartCallback();
    };
    buttonContainer.appendChild(restartButton);

    const quitButton = document.createElement("button");
    quitButton.className = "menu-button quit-btn";
    quitButton.innerText = "Quit to Menu";

    quitButton.onmouseover = () => {
      quitButton.style.backgroundColor = "#cc0000";
    }
    quitButton.onmouseout = () => {
      quitButton.style.backgroundColor = "#ff0000";
    }

    quitButton.onclick = () => {
      document.body.removeChild(overlay);
      this.quitCallback();
    };
    buttonContainer.appendChild(quitButton);

    overlay.appendChild(buttonContainer);
    document.body.appendChild(overlay);
  }
}