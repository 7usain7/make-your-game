export class InputHandler {
  constructor() {
    this.keys = {};
    
    // Needed for event listeners (correct 'this' context)
    this.onKeyDown = this.onKeyDown.bind(this);
    this.onKeyUp = this.onKeyUp.bind(this);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
  }

  onKeyDown(event) {
    const key = event.key;
    
    if (key === ' ' || key.startsWith('Arrow')) {
      event.preventDefault();
    }
    
    // Mark this key as pressed to avoid spam when key held down
    if (!this.keys[key]) {
      this.keys[key] = true;
    }
  }

  onKeyUp(event) {
    const key = event.key;
    this.keys[key] = false;
  }

  isKeyPressed(key) {
    // !! converts to boolean
    return !!this.keys[key];
  }

  destroy() {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
  }
}