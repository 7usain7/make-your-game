export class SoundManager {
    constructor() {
        this.sounds = {}; // Stores { name: { buffer: AudioBuffer, volume: number } }
        this.enabled = true;
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    // Loads an audio file from a URL and decodes it into an AudioBuffer
    async loadSound(name, url, volume = 0.2) {
        try {
            const response = await fetch(url);
            const arrayBuffer = await response.arrayBuffer();
            const audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);

            this.sounds[name] = { buffer: audioBuffer, volume };
        } catch (error) {
            console.error(`Error loading sound`, error);
        }
    }

    playSound(name) {
        const sound = this.sounds[name];
        if (!this.enabled || !sound || !sound.buffer) return;

        // Create the source node (uses the decoded audio data)
        const source = this.audioContext.createBufferSource();
        source.buffer = sound.buffer;

        // Create the gain node (for volume control)
        const gainNode = this.audioContext.createGain();

        // Connect nodes
        source.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        // Set volume using the gain node
        gainNode.gain.setValueAtTime(sound.volume, this.audioContext.currentTime);

        source.start(0);
    }

    toggle() {
        this.enabled = !this.enabled;
    }
}