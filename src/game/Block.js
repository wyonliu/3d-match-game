import * as THREE from 'three';
import gsap from 'gsap';

export default class Block {
  constructor(x, y, z, colorIndex, scene) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.colorIndex = colorIndex;
    this.scene = scene;
    this.isRemoving = false;

    // 颜色方案（霓虹色）
    this.colorPalette = [
      0xa78bfa, // 紫色
      0xec4899, // 粉色
      0xfbbf24, // 黄色
      0x34d399, // 绿色
      0x60a5fa, // 蓝色
      0xf87171, // 红色
    ];

    this.color = this.colorPalette[colorIndex];
    this.createMesh();
  }

  createMesh() {
    // 圆角立方体
    const geometry = new THREE.BoxGeometry(0.9, 0.9, 0.9, 2, 2, 2);

    // 玻璃质感材质
    const material = new THREE.MeshPhysicalMaterial({
      color: this.color,
      metalness: 0.1,
      roughness: 0.2,
      transparent: true,
      opacity: 0.95,
      envMapIntensity: 1,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      emissive: this.color,
      emissiveIntensity: 0.2,
    });

    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.position.set(this.x, this.y, this.z);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;

    // 添加边缘光
    const edgeGeometry = new THREE.EdgesGeometry(geometry);
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.3,
    });
    this.edge = new THREE.LineSegments(edgeGeometry, edgeMaterial);
    this.mesh.add(this.edge);

    // 出场动画
    this.mesh.scale.set(0, 0, 0);
    gsap.to(this.mesh.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 0.3,
      ease: 'back.out(2)',
    });

    this.scene.add(this.mesh);
  }

  moveTo(x, y, z, duration = 0.5) {
    this.x = x;
    this.y = y;
    this.z = z;

    return gsap.to(this.mesh.position, {
      x,
      y,
      z,
      duration,
      ease: 'power2.out',
    });
  }

  remove() {
    if (this.isRemoving) return;
    this.isRemoving = true;

    // 消失动画
    gsap.to(this.mesh.scale, {
      x: 0,
      y: 0,
      z: 0,
      duration: 0.2,
      ease: 'back.in(2)',
      onComplete: () => {
        this.scene.remove(this.mesh);
        this.mesh.geometry.dispose();
        this.mesh.material.dispose();
        if (this.edge) {
          this.edge.geometry.dispose();
          this.edge.material.dispose();
        }
      },
    });

    // 旋转动画
    gsap.to(this.mesh.rotation, {
      x: Math.PI * 2,
      y: Math.PI * 2,
      duration: 0.2,
    });
  }

  highlight(intensity = 1) {
    gsap.to(this.mesh.material, {
      emissiveIntensity: intensity,
      duration: 0.2,
    });
  }
}
