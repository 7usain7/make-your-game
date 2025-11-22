export class FPSCounter {

  constructor() {
    this.fps = 0;
    this.frames = 0;
    this.lastTime = performance.now();
    this.frameTimestamps = []; // Store recent frame times
  }

  // Calling this every frame
  update() {
    const currentTime = performance.now();
    this.frames++;
    
    // Track individual frame
    this.frameTimestamps.push(currentTime);
    
    if (this.frameTimestamps.length > 70) {
      this.frameTimestamps.shift();
    }
    
    // Calculate FPS every second
    // 16.666ms (one frame)
    if (currentTime >= this.lastTime + 1000) {
      this.fps = Math.round((this.frames * 1000) / (currentTime - this.lastTime));
      this.frames = 0;
      this.lastTime = currentTime;
    }
  }

  getFPS() {
    return this.fps;
  }
  
  // Detect frame drops (when frame takes too long)
  getAverageFrameTime() {
    if (this.frameTimestamps.length < 2) return 0;
    
    let total = 0;
    for (let i = 1; i < this.frameTimestamps.length; i++) {
      total += this.frameTimestamps[i] - this.frameTimestamps[i - 1];
    }
    return total / (this.frameTimestamps.length - 1);
  }
}