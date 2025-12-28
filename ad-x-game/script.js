const gameArea = document.getElementById('game-area');
const scoreEl = document.getElementById('score');
const comboEl = document.getElementById('combo');

let score = 0;
let combo = 0;

// 広告をランダム生成
function spawnAd() {
  const ad = document.createElement('div');
  ad.className = 'ad';
  const x = Math.random() * (gameArea.clientWidth - 120);
  const y = Math.random() * (gameArea.clientHeight - 50);
  ad.style.left = x + 'px';
  ad.style.top = y + 'px';
  ad.innerHTML = '<span>×</span>';
  
  ad.addEventListener('click', () => {
    score += 10;
    combo += 1;
    scoreEl.textContent = score;
    comboEl.textContent = combo;
    ad.remove();
  });

  gameArea.appendChild(ad);

  // 広告は10秒後に自動消滅
  setTimeout(() => {
    if (ad.parentNode) {
      ad.remove();
      combo = 0; // ミス扱いでコンボリセット
      comboEl.textContent = combo;
    }
  }, 10000);
}

// 定期的に広告を出す
setInterval(spawnAd, 1500);
