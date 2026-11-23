// ==========================================================
// scene-background.js：畫點陣風景（天空、太陽、雲、山、樹、草地、水）
// 釣魚畫面（index.html）和關卡頁面都用這裡的 drawLandscape 來畫，兩邊的風景才會一模一樣
//
// 有兩種場景：
//   'lake'   小湖：藍色的湖水、慢慢晃動的波紋
//   'stream' 溪邊：清澈的藍綠色溪水、往右流動的水紋、岸邊的石頭、遠方的小瀑布
//
// 關卡頁面：在 </body> 前面加上 <script src="scene-background.js"></script>，
//           會自動在最底層畫出風景（場景跟著這一頁的字決定，pageSceneId 在 game-data.js 裡）
// ==========================================================


const LANDSCAPE_TREE = [
  '..T..',
  '.TTT.',
  '.TTT.',
  'TTTTT',
  '.TTT.',
  'TTTTT',
  'TTTTT',
  '..W..'
];
// 松樹的點陣圖（T 葉子、W 樹幹）

const LANDSCAPE_TREE_COLORS = { T: '#2b8a3e', W: '#7f5539' };
// 松樹的顏色

const WATER_COLORS = {
  lake:   ['#339af0', '#228be6', '#1c7ed6'],
  stream: ['#3bc9db', '#22b8cf', '#1098ad']
};
// 水的顏色（上、中、下三層）：小湖是藍色，溪邊是比較清澈的藍綠色


function drawLandscape(context, unit, gameWidth, gameHeight, waterTop, sceneId, time) {
  // 畫一整片風景
  //   context：畫在哪張畫布上
  //   unit：一格幾像素；gameWidth、gameHeight：畫面有幾格寬、幾格高
  //   waterTop：水面在第幾格；sceneId：'lake' 或 'stream'
  //   time：遊戲開始後經過幾秒（用來讓雲和水動起來；關卡頁面傳 0，風景就是靜止的）

  function rect(x, y, w, h, color) {
    // 用「格」為單位畫一個方塊
    const left = Math.round(x * unit);
    const top = Math.round(y * unit);
    const right = Math.round((x + w) * unit);
    const bottom = Math.round((y + h) * unit);
    context.fillStyle = color;
    context.fillRect(left, top, right - left, bottom - top);
  }

  function drawTree(x, y) {
    // 畫一棵點陣松樹
    for (let row = 0; row < LANDSCAPE_TREE.length; row++) {
      for (let col = 0; col < LANDSCAPE_TREE[row].length; col++) {
        const letter = LANDSCAPE_TREE[row][col];
        if (letter !== '.') {
          rect(x + col, y + row, 1, 1, LANDSCAPE_TREE_COLORS[letter]);
        }
      }
    }
  }

  // ----- 天空：上深下淺的三條藍色帶 -----
  rect(0, 0, gameWidth, waterTop, '#4dabf7');
  rect(0, waterTop * 0.25, gameWidth, waterTop, '#74c0fc');
  rect(0, waterTop * 0.45, gameWidth, waterTop, '#a5d8ff');

  // ----- 太陽：用方塊拼成的圓 -----
  for (let dy = -4; dy <= 4; dy++) {
    for (let dx = -4; dx <= 4; dx++) {
      if (dx * dx + dy * dy <= 17) {
        rect(gameWidth - 12 + dx, 6 + dy, 1, 1, '#ffe066');
      }
    }
  }

  // ----- 雲：慢慢往右飄 -----
  const clouds = [[0.08, 0.10, 1.0], [0.42, 0.04, 0.7], [0.70, 0.16, 1.3]];
  // 每朵雲的 [左右位置（畫面寬的幾成）, 上下位置（幾成）, 速度]
  for (let i = 0; i < clouds.length; i++) {
    let x = (gameWidth * clouds[i][0] + time * clouds[i][2]) % (gameWidth + 20) - 2;
    // 隨著時間往右移；飄出右邊就從左邊回來（% 是「除完的餘數」）
    x = Math.round(x);
    const y = Math.round(waterTop * clouds[i][1]) + 2;
    rect(x + 2, y, 8, 2, '#ffffff');
    rect(x, y + 2, 13, 2, '#ffffff');
    // 兩個白色長方塊疊在一起，就是一朵點陣雲
  }

  // ----- 山：一格一格算出每一直排的山有多高 -----
  const mountainBase = Math.round(waterTop * 0.68);
  const peaks = [[gameWidth * 0.13, 12], [gameWidth * 0.45, 16], [gameWidth * 0.8, 13]];
  // 三座山的 [位置, 高度]
  for (let x = 0; x < gameWidth; x++) {
    let height = 0;
    for (let p = 0; p < peaks.length; p++) {
      const h = peaks[p][1] - Math.abs(x - peaks[p][0]) * 0.8;
      // 離山頂越遠越矮
      if (h > height) {
        height = h;
      }
    }
    height = Math.round(height);
    if (height > 0) {
      rect(x, mountainBase - height, 1, height, '#4c6ef5');
      // 山的本體
      rect(x, mountainBase - height, 1, Math.min(3, height), '#dbe4ff');
      // 山頂的白雪
    }
  }

  if (sceneId === 'stream') {
    // ----- 溪邊：左邊的山有一條小瀑布 -----
    const fallX = Math.round(gameWidth * 0.13) + 2;
    // 瀑布的位置：左邊那座山，偏右一點
    const fallTop = mountainBase - 8;
    rect(fallX, fallTop, 2, waterTop - fallTop, '#e7f5ff');
    // 白色的水柱（從山上一路流到水面）
    for (let y = fallTop; y < waterTop; y = y + 3) {
      const shift = Math.floor(time * 6 + y) % 3;
      // 讓水柱上的淡藍色小點往下流動
      rect(fallX + (y % 2), y + shift, 1, 1, '#a5d8ff');
    }
  }

  // ----- 遠方的草地和樹 -----
  rect(0, mountainBase, gameWidth, waterTop - mountainBase, '#82c91e');
  for (let x = -2, i = 0; x < gameWidth; x = x + 6, i++) {
    // 每隔 6 格種一棵樹（i 用來讓樹的高低有一點變化）
    if (sceneId === 'stream' && Math.abs(x - gameWidth * 0.13) < 4) {
      continue;
      // 溪邊：瀑布前面不種樹，才看得到瀑布
    }
    drawTree(Math.round(x), Math.round(waterTop * 0.62) - (i % 2));
  }
  rect(0, waterTop * 0.78, gameWidth, waterTop * 0.22, '#94d82d');
  // 近處比較亮的草地
  for (let i = 0; i < 12; i++) {
    const fx = Math.round((i * 37) % gameWidth);
    const fy = Math.round(waterTop * 0.8 + (i * 13) % Math.max(1, waterTop * 0.16));
    rect(fx, fy, 1, 1, i % 2 === 0 ? '#ffffff' : '#ffe066');
    // 小花：用固定的算式決定位置（不用隨機，每次畫都一樣）
  }
  rect(0, waterTop - 2, gameWidth, 2, '#5c940d');
  // 岸邊深綠色的邊

  // ----- 水：上淺下深的三層顏色 -----
  const water = WATER_COLORS[sceneId] || WATER_COLORS.lake;
  rect(0, waterTop, gameWidth, gameHeight - waterTop, water[0]);
  rect(0, waterTop + (gameHeight - waterTop) * 0.35, gameWidth, gameHeight, water[1]);
  rect(0, waterTop + (gameHeight - waterTop) * 0.7, gameWidth, gameHeight, water[2]);

  if (sceneId === 'stream') {
    // ----- 溪邊：水底的小石頭 -----
    for (let i = 0; i < 16; i++) {
      const px = Math.round((i * 29 + 5) % gameWidth);
      const py = Math.round(gameHeight - 2 - (i * 7) % 6);
      rect(px, py, 2 + (i % 2), 1, i % 3 === 0 ? '#868e96' : '#adb5bd');
    }
    // ----- 溪邊：往右流動的水紋（比湖水的波紋多、而且一直往右流） -----
    for (let i = 0; i < 22; i++) {
      const baseX = (i * 23) % gameWidth;
      const x = Math.round((baseX + time * (6 + (i % 3) * 3)) % (gameWidth + 10) - 5);
      // 每條水紋往右流的速度有快有慢；流出右邊就從左邊回來
      const y = Math.round(waterTop + 2 + (i * 17) % Math.max(1, gameHeight - waterTop - 6));
      rect(x, y, 4 + (i % 4), 1, 'rgba(255, 255, 255, 0.35)');
    }
    // ----- 溪邊：岸邊的石頭（一半在水裡） -----
    const rocks = [[0.05, 5], [0.3, 4], [0.58, 6], [0.9, 4]];
    // 每顆石頭的 [位置（畫面寬的幾成）, 寬度]
    for (let i = 0; i < rocks.length; i++) {
      const rx = Math.round(gameWidth * rocks[i][0]);
      const rw = rocks[i][1];
      rect(rx + 1, waterTop - 2, rw - 2, 1, '#adb5bd');
      rect(rx, waterTop - 1, rw, 2, '#868e96');
      rect(rx + 1, waterTop + 1, rw - 1, 1, '#495057');
      // 上面淺灰、中間灰、下面深灰（泡在水裡的部分比較暗）
    }
  } else {
    // ----- 小湖：淡淡的白色波紋，左右輕輕晃動 -----
    for (let i = 0; i < 14; i++) {
      const rx = Math.round((i * 23) % gameWidth + Math.sin(time * 0.8 + i) * 2);
      const ry = Math.round(waterTop + 2 + (i * 17) % Math.max(1, gameHeight - waterTop - 4));
      rect(rx, ry, 3 + (i % 5), 1, 'rgba(255, 255, 255, 0.25)');
    }
  }
}


function landscapeSize(width, height) {
  // 依照畫面大小，算出一格多大、有幾格寬、幾格高、水面在哪（釣魚畫面和關卡頁面用同一個算法）
  const unit = Math.min(width / 72, height / 120);
  // 橫的至少 72 格、直的至少 120 格
  const gameHeight = height / unit;
  return {
    unit: unit,
    gameWidth: width / unit,
    gameHeight: gameHeight,
    waterTop: Math.round(gameHeight * 0.38)
    // 水面在 38% 的高度
  };
}


// ---------- 關卡頁面：自動在最底層畫風景 ----------
// 釣魚畫面（index.html）自己會畫，所以只有在網頁上有 class="level-page" 時才執行

if (document.body && document.body.classList.contains('level-page')) {
  const sceneCanvas = document.createElement('canvas');
  // 做一張新的畫布
  sceneCanvas.id = 'sceneBackground';
  // CSS（game-style.css）會把它固定在最底層、佔滿整個螢幕
  document.body.insertBefore(sceneCanvas, document.body.firstChild);
  const sceneContext = sceneCanvas.getContext('2d');

  function drawPageScene() {
    // 依照現在的螢幕大小畫一次風景
    const ratio = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;
    sceneCanvas.style.width = width + 'px';
    sceneCanvas.style.height = height + 'px';
    sceneCanvas.width = Math.round(width * ratio);
    sceneCanvas.height = Math.round(height * ratio);
    sceneContext.setTransform(ratio, 0, 0, ratio, 0, 0);
    const size = landscapeSize(width, height);
    drawLandscape(sceneContext, size.unit, size.gameWidth, size.gameHeight, size.waterTop, pageSceneId(), 0);
    // 最後一個 0：時間停在 0，風景是靜止的
  }

  drawPageScene();
  window.addEventListener('resize', drawPageScene);
  // 螢幕大小改變時重畫
}
