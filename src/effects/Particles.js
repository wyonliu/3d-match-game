import * as THREE from 'three';
import gsap from 'gsap';

export default class ParticleSystem {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
  }

  createExplosion(position, color, count = 30) {
    const geometry = new THREE.BufferGeometry();
    const positions = [];
    const velocities = [];
    const sizes = [];

    for (let i = 0; i < count; i++) {
      // 初始位置
      positions.push(position.x, position.y, position.z);

      // 随机速度（球形爆炸）
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const speed = 0.1 + Math.random() * 0.2;

      velocities.push(
        Math.sin(phi) * Math.cos(theta) * speed,
        Math.sin(phi) * Math.sin(theta) * speed,
        Math.cos(phi) * speed
      );

      // 随机大小
      sizes.push(0.1 + Math.random() * 0.2);
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.Float32BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
      color: color,
      size: 0.2,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particleSystem = new THREE.Points(geometry, material);
    this.scene.add(particleSystem);

    // 存储粒子系统和速度
    const particle = {
      system: particleSystem,
      velocities: velocities,
      life: 1.0,
      maxLife: 1.0,
    };

    this.particles.push(particle);

    // 淡出动画
    gsap.to(material, {
      opacity: 0,
      duration: 1,
      onComplete: () => {
        this.scene.remove(particleSystem);
        geometry.dispose();
        material.dispose();
        const index = this.particles.indexOf(particle);
        if (index > -1) {
          this.particles.splice(index, 1);
        }
      },
    });
  }

  update() {
    this.particles.forEach(particle => {
      const positions = particle.system.geometry.attributes.position.array;
      const velocities = particle.velocities;

      for (let i = 0; i < positions.length; i += 3) {
        // 更新位置
        positions[i] += velocities[i];
        positions[i + 1] += velocities[i + 1];
        positions[i + 2] += velocities[i + 2];

        // 应用重力
        velocities[i + 1] -= 0.01;

        // 减速
        velocities[i] *= 0.98;
        velocities[i + 1] *= 0.98;
        velocities[i + 2] *= 0.98;
      }

      particle.system.geometry.attributes.position.needsUpdate = true;
      particle.life -= 0.016; // ~60fps
    });

    // 移除生命结束的粒子
    this.particles = this.particles.filter(p => p.life > 0);
  }

  createTrail(startPos, endPos, color) {
    // 创建轨迹效果
    const points = [];
    const segments = 10;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const x = startPos.x + (endPos.x - startPos.x) * t;
      const y = startPos.y + (endPos.y - startPos.y) * t;
      const z = startPos.z + (endPos.z - startPos.z) * t;
      points.push(new THREE.Vector3(x, y, z));
    }

    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: color,
      transparent: true,
      opacity: 0.8,
      linewidth: 3,
    });

    const line = new THREE.Line(geometry, material);
    this.scene.add(line);

    // 淡出
    gsap.to(material, {
      opacity: 0,
      duration: 0.5,
      onComplete: () => {
        this.scene.remove(line);
        geometry.dispose();
        material.dispose();
      },
    });
  }
}
