import Block from './Block.js';

export default class Grid {
  constructor(scene, width, height, depth) {
    this.scene = scene;
    this.width = width;
    this.height = height;
    this.depth = depth;
    this.blocks = [];
    this.grid = []; // 3D数组存储方块引用
  }

  generateBlocks() {
    // 初始化3D网格数组
    this.grid = Array(this.width).fill(null).map(() =>
      Array(this.height).fill(null).map(() =>
        Array(this.depth).fill(null)
      )
    );

    // 生成方块
    for (let x = 0; x < this.width; x++) {
      for (let y = 0; y < this.height; y++) {
        for (let z = 0; z < this.depth; z++) {
          const colorIndex = Math.floor(Math.random() * 6);
          const block = new Block(
            x - this.width / 2 + 0.5,
            y,
            z - this.depth / 2 + 0.5,
            colorIndex,
            this.scene
          );
          this.blocks.push(block);
          this.grid[x][y][z] = block;
        }
      }
    }

    // 确保至少有一些可以消除的组合
    this.ensureValidStartingGrid();
  }

  ensureValidStartingGrid() {
    // 检查是否有可消除的组合，如果没有则重新生成部分方块
    let attempts = 0;
    while (!this.hasValidMoves() && attempts < 10) {
      // 随机改变一些方块的颜色
      for (let i = 0; i < 20; i++) {
        const x = Math.floor(Math.random() * this.width);
        const y = Math.floor(Math.random() * this.height);
        const z = Math.floor(Math.random() * this.depth);

        if (this.grid[x][y][z]) {
          const newColorIndex = Math.floor(Math.random() * 6);
          this.grid[x][y][z].colorIndex = newColorIndex;
          this.grid[x][y][z].color = this.grid[x][y][z].colorPalette[newColorIndex];
          this.grid[x][y][z].mesh.material.color.setHex(this.grid[x][y][z].color);
          this.grid[x][y][z].mesh.material.emissive.setHex(this.grid[x][y][z].color);
        }
      }
      attempts++;
    }
  }

  getBlockByMesh(mesh) {
    return this.blocks.find(block => block && block.mesh === mesh);
  }

  findConnectedBlocks(startBlock) {
    const connected = [];
    const visited = new Set();
    const queue = [startBlock];
    const targetColor = startBlock.colorIndex;

    while (queue.length > 0) {
      const block = queue.shift();
      const key = `${block.x},${block.y},${block.z}`;

      if (visited.has(key)) continue;
      visited.add(key);

      if (block.colorIndex === targetColor) {
        connected.push(block);

        // 检查6个方向的邻居
        const neighbors = this.getNeighbors(block);
        neighbors.forEach(neighbor => {
          const neighborKey = `${neighbor.x},${neighbor.y},${neighbor.z}`;
          if (!visited.has(neighborKey)) {
            queue.push(neighbor);
          }
        });
      }
    }

    return connected;
  }

  getNeighbors(block) {
    const neighbors = [];
    const directions = [
      [1, 0, 0], [-1, 0, 0],
      [0, 1, 0], [0, -1, 0],
      [0, 0, 1], [0, 0, -1],
    ];

    const gridX = Math.round(block.x + this.width / 2 - 0.5);
    const gridY = Math.round(block.y);
    const gridZ = Math.round(block.z + this.depth / 2 - 0.5);

    directions.forEach(([dx, dy, dz]) => {
      const nx = gridX + dx;
      const ny = gridY + dy;
      const nz = gridZ + dz;

      if (
        nx >= 0 && nx < this.width &&
        ny >= 0 && ny < this.height &&
        nz >= 0 && nz < this.depth &&
        this.grid[nx][ny][nz]
      ) {
        neighbors.push(this.grid[nx][ny][nz]);
      }
    });

    return neighbors;
  }

  removeBlock(block) {
    const gridX = Math.round(block.x + this.width / 2 - 0.5);
    const gridY = Math.round(block.y);
    const gridZ = Math.round(block.z + this.depth / 2 - 0.5);

    this.grid[gridX][gridY][gridZ] = null;
    block.remove();

    const index = this.blocks.indexOf(block);
    if (index > -1) {
      this.blocks.splice(index, 1);
    }
  }

  applyGravity() {
    // 对每一列应用重力
    for (let x = 0; x < this.width; x++) {
      for (let z = 0; z < this.depth; z++) {
        this.applyColumnGravity(x, z);
      }
    }
  }

  applyColumnGravity(x, z) {
    // 从底部向上检查空位
    let writeIndex = 0;
    const column = [];

    for (let y = 0; y < this.height; y++) {
      if (this.grid[x][y][z]) {
        column.push(this.grid[x][y][z]);
      }
    }

    // 清空列
    for (let y = 0; y < this.height; y++) {
      this.grid[x][y][z] = null;
    }

    // 重新放置方块
    column.forEach((block, index) => {
      this.grid[x][index][z] = block;
      const newX = x - this.width / 2 + 0.5;
      const newY = index;
      const newZ = z - this.depth / 2 + 0.5;
      block.moveTo(newX, newY, newZ, 0.3);
    });
  }

  fillEmpty() {
    // 填充空位
    for (let x = 0; x < this.width; x++) {
      for (let z = 0; z < this.depth; z++) {
        for (let y = 0; y < this.height; y++) {
          if (!this.grid[x][y][z]) {
            const colorIndex = Math.floor(Math.random() * 6);
            const block = new Block(
              x - this.width / 2 + 0.5,
              y + this.height, // 从顶部掉落
              z - this.depth / 2 + 0.5,
              colorIndex,
              this.scene
            );
            this.blocks.push(block);
            this.grid[x][y][z] = block;

            // 立即移动到正确位置
            setTimeout(() => {
              block.moveTo(
                x - this.width / 2 + 0.5,
                y,
                z - this.depth / 2 + 0.5,
                0.5
              );
            }, 50);
          }
        }
      }
    }
  }

  findAllMatches() {
    // 查找所有可以自动消除的组合
    const matches = [];
    const checked = new Set();

    for (let x = 0; x < this.width; x++) {
      for (let y = 0; y < this.height; y++) {
        for (let z = 0; z < this.depth; z++) {
          const block = this.grid[x][y][z];
          if (block && !checked.has(block)) {
            const connected = this.findConnectedBlocks(block);
            connected.forEach(b => checked.add(b));

            if (connected.length >= 3) {
              matches.push(connected);
            }
          }
        }
      }
    }

    return matches;
  }

  hasValidMoves() {
    // 检查是否还有可以消除的组合
    for (let x = 0; x < this.width; x++) {
      for (let y = 0; y < this.height; y++) {
        for (let z = 0; z < this.depth; z++) {
          const block = this.grid[x][y][z];
          if (block) {
            const connected = this.findConnectedBlocks(block);
            if (connected.length >= 3) {
              return true;
            }
          }
        }
      }
    }
    return false;
  }

  clear() {
    this.blocks.forEach(block => {
      if (block && block.mesh) {
        this.scene.remove(block.mesh);
        block.mesh.geometry.dispose();
        block.mesh.material.dispose();
      }
    });
    this.blocks = [];
    this.grid = [];
  }
}
