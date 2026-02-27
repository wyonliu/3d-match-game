export default class CameraShake {
  constructor(camera) {
    this.camera = camera;
    this.originalPosition = camera.position.clone();
    this.shakeIntensity = 0;
    this.shakeDuration = 0;
    this.shakeTime = 0;
  }

  shake(intensity = 0.3, duration = 0.3) {
    this.shakeIntensity = intensity;
    this.shakeDuration = duration;
    this.shakeTime = 0;
  }

  update() {
    if (this.shakeTime < this.shakeDuration) {
      const progress = this.shakeTime / this.shakeDuration;
      const easeOut = 1 - progress;

      const offsetX = (Math.random() - 0.5) * this.shakeIntensity * easeOut;
      const offsetY = (Math.random() - 0.5) * this.shakeIntensity * easeOut;
      const offsetZ = (Math.random() - 0.5) * this.shakeIntensity * easeOut;

      // 注意：不直接修改camera.position，而是在OrbitControls的基础上添加偏移
      // 这里简化处理，实际应用中可能需要更复杂的处理
      this.camera.position.x += offsetX;
      this.camera.position.y += offsetY;
      this.camera.position.z += offsetZ;

      this.shakeTime += 0.016; // ~60fps
    }
  }
}
