export default class AudioManager {
  constructor() {
    this.context = null;
    this.bgMusic = null;
    this.enabled = true;

    // 使用Web Audio API生成音效
    try {
      this.context = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.warn('Web Audio API not supported');
      this.enabled = false;
    }
  }

  playMatch(combo = 1) {
    if (!this.enabled || !this.context) return;

    const oscillator = this.context.createOscillator();
    const gainNode = this.context.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.context.destination);

    // Combo越高，音调越高
    const baseFreq = 400;
    oscillator.frequency.value = baseFreq + (combo * 100);
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, this.context.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.1);

    oscillator.start(this.context.currentTime);
    oscillator.stop(this.context.currentTime + 0.1);
  }

  playError() {
    if (!this.enabled || !this.context) return;

    const oscillator = this.context.createOscillator();
    const gainNode = this.context.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.context.destination);

    oscillator.frequency.value = 150;
    oscillator.type = 'sawtooth';

    gainNode.gain.setValueAtTime(0.2, this.context.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.2);

    oscillator.start(this.context.currentTime);
    oscillator.stop(this.context.currentTime + 0.2);
  }

  playBackgroundMusic() {
    // 简单的背景音乐循环
    if (!this.enabled || !this.context) return;

    // 这里可以添加更复杂的背景音乐
    // 为了简化，我们暂时跳过
  }

  stopBackgroundMusic() {
    // 停止背景音乐
  }
}
