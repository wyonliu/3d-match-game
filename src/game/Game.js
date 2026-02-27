import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import Grid from './Grid.js';
import ParticleSystem from '../effects/Particles.js';
import CameraShake from '../effects/CameraShake.js';
import AudioManager from '../audio/AudioManager.js';

export default class Game {
  constructor() {
    this.container = document.getElementById('game-container');
    this.score = 0;
    this.combo = 0;
    this.isPlaying = false;
    this.selectedBlocks = [];

    this.initScene();
    this.initLighting();
    this.initControls();
    this.initRaycaster();
    this.initGrid();
    this.initEffects();
    this.initAudio();
    this.initEventListeners();

    this.animate();
  }

  initScene() {
    // 场景
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a0014);
    this.scene.fog = new THREE.Fog(0x0a0014, 20, 50);

    // 相机
    this.camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.set(10, 12, 15);
    this.camera.lookAt(0, 0, 0);

    // 渲染器
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance"
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // 性能优化
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
    this.container.appendChild(this.renderer.domElement);

    // 添加背景星空
    this.createStarField();
  }

  createStarField() {
    const starsGeometry = new THREE.BufferGeometry();
    const starCount = 2000;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 100;
      positions[i + 1] = (Math.random() - 0.5) * 100;
      positions[i + 2] = (Math.random() - 0.5) * 100;

      const color = new THREE.Color();
      color.setHSL(Math.random(), 0.5, 0.7);
      colors[i] = color.r;
      colors[i + 1] = color.g;
      colors[i + 2] = color.b;
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starsGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const starsMaterial = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.8
    });

    this.stars = new THREE.Points(starsGeometry, starsMaterial);
    this.scene.add(this.stars);
  }

  initLighting() {
    // 环境光
    const ambientLight = new THREE.AmbientLight(0x6366f1, 0.4);
    this.scene.add(ambientLight);

    // 主光源
    const mainLight = new THREE.DirectionalLight(0xa78bfa, 1);
    mainLight.position.set(10, 20, 10);
    mainLight.castShadow = true;
    mainLight.shadow.camera.left = -15;
    mainLight.shadow.camera.right = 15;
    mainLight.shadow.camera.top = 15;
    mainLight.shadow.camera.bottom = -15;
    mainLight.shadow.mapSize.width = 2048;
    mainLight.shadow.mapSize.height = 2048;
    this.scene.add(mainLight);

    // 补光
    const fillLight = new THREE.DirectionalLight(0xec4899, 0.5);
    fillLight.position.set(-10, 10, -10);
    this.scene.add(fillLight);

    // 点光源（动态）
    this.pointLight = new THREE.PointLight(0xfbbf24, 2, 30);
    this.pointLight.position.set(0, 10, 0);
    this.scene.add(this.pointLight);
  }

  initControls() {
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.minDistance = 10;
    this.controls.maxDistance = 30;
    this.controls.maxPolarAngle = Math.PI / 2;
  }

  initRaycaster() {
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
  }

  initGrid() {
    this.grid = new Grid(this.scene, 8, 8, 6); // 8x8x6 网格
  }

  initEffects() {
    this.particleSystem = new ParticleSystem(this.scene);
    this.cameraShake = new CameraShake(this.camera);
  }

  initAudio() {
    this.audio = new AudioManager();
  }

  initEventListeners() {
    window.addEventListener('resize', () => this.onWindowResize());
    this.renderer.domElement.addEventListener('click', (e) => this.onClick(e));
    this.renderer.domElement.addEventListener('mousemove', (e) => this.onMouseMove(e));
  }

  onWindowResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  onMouseMove(event) {
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    // 高亮悬停的方块
    if (this.isPlaying) {
      this.raycaster.setFromCamera(this.mouse, this.camera);
      const intersects = this.raycaster.intersectObjects(this.grid.blocks.map(b => b.mesh), true);

      // 重置所有方块的发光
      this.grid.blocks.forEach(block => {
        if (block && block.mesh) {
          block.mesh.material.emissiveIntensity = 0.2;
        }
      });

      // 高亮悬停方块
      if (intersects.length > 0) {
        const block = this.grid.getBlockByMesh(intersects[0].object);
        if (block) {
          block.mesh.material.emissiveIntensity = 0.8;
        }
      }
    }
  }

  onClick(event) {
    if (!this.isPlaying) return;

    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(this.grid.blocks.map(b => b.mesh), true);

    if (intersects.length > 0) {
      const clickedBlock = this.grid.getBlockByMesh(intersects[0].object);
      if (clickedBlock) {
        this.handleBlockClick(clickedBlock);
      }
    }
  }

  handleBlockClick(block) {
    // 查找相邻的同色方块
    const connectedBlocks = this.grid.findConnectedBlocks(block);

    if (connectedBlocks.length >= 3) {
      this.removeBlocks(connectedBlocks);
    } else {
      // 提示无法消除（播放错误音效）
      this.audio.playError();
    }
  }

  removeBlocks(blocks) {
    const baseScore = blocks.length * 10;
    this.combo++;
    const comboMultiplier = Math.min(this.combo, 10);
    const scoreGain = baseScore * comboMultiplier;

    this.score += scoreGain;
    this.updateScore();

    // 播放消除音效
    this.audio.playMatch(this.combo);

    // 相机震动（combo越高震动越强）
    this.cameraShake.shake(0.2 + this.combo * 0.05);

    // 显示Combo提示
    if (this.combo > 1) {
      this.showComboPopup(this.combo);
    }

    // 为每个方块创建粒子效果
    blocks.forEach(block => {
      const color = block.color;
      const position = block.mesh.position.clone();
      this.particleSystem.createExplosion(position, color, 20 + this.combo * 5);

      // 移除方块（带动画）
      this.grid.removeBlock(block);
    });

    // 等待动画完成后，应用重力和检查连锁
    setTimeout(() => {
      this.grid.applyGravity();

      // 填充新方块
      setTimeout(() => {
        this.grid.fillEmpty();

        // 检查是否有自动连锁
        setTimeout(() => {
          this.checkAutoMatch();
        }, 300);
      }, 500);
    }, 200);
  }

  checkAutoMatch() {
    // 检查是否还有可自动消除的组合
    const autoMatches = this.grid.findAllMatches();

    if (autoMatches.length > 0) {
      // 自动触发连锁消除
      setTimeout(() => {
        this.removeBlocks(autoMatches[0]);
      }, 200);
    } else {
      // 没有连锁了，重置combo
      if (this.combo > 0) {
        setTimeout(() => {
          this.combo = 0;
          this.updateScore();
        }, 1000);
      }

      // 检查是否还有可移动的步骤
      if (!this.grid.hasValidMoves()) {
        this.gameOver();
      }
    }
  }

  updateScore() {
    document.getElementById('score').textContent = this.score;

    if (this.combo > 1) {
      document.getElementById('combo').textContent = `COMBO x${this.combo}`;
    } else {
      document.getElementById('combo').textContent = '';
    }
  }

  showComboPopup(combo) {
    const popup = document.getElementById('combo-popup');
    popup.textContent = `COMBO x${combo}!`;
    popup.style.opacity = '1';
    popup.style.transform = 'translate(-50%, -50%) scale(1)';

    setTimeout(() => {
      popup.style.transition = 'all 0.5s ease-out';
      popup.style.opacity = '0';
      popup.style.transform = 'translate(-50%, -50%) scale(1.5)';
    }, 500);
  }

  start() {
    this.isPlaying = true;
    this.grid.generateBlocks();
    this.audio.playBackgroundMusic();
  }

  restart() {
    this.score = 0;
    this.combo = 0;
    this.updateScore();
    this.grid.clear();
    this.start();
  }

  gameOver() {
    this.isPlaying = false;
    document.getElementById('final-score').textContent = this.score;
    document.getElementById('game-over-screen').classList.add('show');
    this.audio.stopBackgroundMusic();
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    // 更新控制器
    this.controls.update();

    // 更新粒子系统
    this.particleSystem.update();

    // 更新相机震动
    this.cameraShake.update();

    // 旋转星空
    if (this.stars) {
      this.stars.rotation.y += 0.0001;
    }

    // 动态光照效果
    const time = Date.now() * 0.001;
    this.pointLight.intensity = 2 + Math.sin(time * 2) * 0.5;
    this.pointLight.position.x = Math.sin(time) * 5;
    this.pointLight.position.z = Math.cos(time) * 5;

    // 渲染场景
    this.renderer.render(this.scene, this.camera);
  }
}
