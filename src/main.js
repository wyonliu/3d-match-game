import Game from './game/Game.js';

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', () => {
  const game = new Game();

  // 开始按钮
  const startBtn = document.getElementById('start-btn');
  const startScreen = document.getElementById('start-screen');

  startBtn.addEventListener('click', () => {
    startScreen.classList.add('hidden');
    game.start();
  });

  // 重新开始按钮
  const restartBtn = document.getElementById('restart-btn');
  restartBtn.addEventListener('click', () => {
    document.getElementById('game-over-screen').classList.remove('show');
    game.restart();
  });

  // 使游戏实例全局可用（用于调试）
  window.game = game;
});
