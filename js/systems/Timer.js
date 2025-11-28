export class Timer {
  constructor(onUpdate, onComplete) {
    this.onUpdate = onUpdate;
    this.onComplete = onComplete;
    this.elapsed = 0;
    this.running = false;
    this.startTime = null;
    this.timerId = null;
  }
  createTimerDisplay() {
    this.timerDisplay = document.createElement("div");
    this.timerDisplay.id = "timer-display";
    this.timerDisplay.className = "hud-item";
    this.timerDisplay.textContent = `Time: 0.0s`;
    const hudCenter = document.getElementById("hud-right");
    hudCenter.appendChild(this.timerDisplay);

    this.onUpdate = (time) => {
      this.timerDisplay.textContent = `Time: ${time}s`;
    };
  }

  start() {
    if (this.running) return;

    this.running = true;
    this.startTime = Date.now() - this.elapsed;
    
    const updateTimer = () => {
      if (!this.running) return;
      
      this.elapsed = Date.now() - this.startTime;
      
      // Format time to seconds with 1 decimal place
      const seconds = (this.elapsed / 1000).toFixed(1);
      
      if (this.onUpdate) {
        this.onUpdate(seconds);
      }
      
      this.timerId = setTimeout(updateTimer, 100); // Update every 100ms for smooth decimal display
    };
    
    updateTimer();
  }

  pause() {
    if (!this.running) return;

    this.running = false;
    this.elapsed = Date.now() - this.startTime;
    clearTimeout(this.timerId);
  }

  reset() {
    this.running = false;
    clearTimeout(this.timerId);
    this.elapsed = 0;
    this.startTime = null;
    
    // Call update with 0.0 when reset
    if (this.onUpdate) {
      this.onUpdate("0.0");
    }
    this.start();
  }

  getTime() {
    return (this.elapsed / 1000).toFixed(1);
  }
}