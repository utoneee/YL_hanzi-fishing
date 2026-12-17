// ==========================================================
// scene-background.js：畫點陣風景（天空、太陽、雲、山、樹、草地、水）
// 釣魚畫面（index.html）和關卡頁面都用這裡的 drawLandscape 來畫，兩邊的風景才會一模一樣
//
// 有兩種場景：
//   'lake'   小湖：藍色的湖水、慢慢晃動的波紋
//   'stream' 溪邊：有縱深的樹林、石頭小山的瀑布、岸邊的石頭和花、往右流動的溪水（drawStreamScene）
//   'beach'  海邊：遠方的山和海平線、沙灘和椰子樹、木頭碼頭、浪花、海底的沙子和海草（drawBeachScene）
//   'pond'   荷花池：小丘和柳樹、岸邊的蘆葦、綠藍色的池水、水面上的荷葉和荷花（drawPondScene）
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
  lake:   ['#339af0', '#228be6', '#1c7ed6']
};
// 小湖的水的顏色（上、中、下三層）。溪邊的水寫在 drawStreamScene 裡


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

  if (sceneId === 'pond') {
    drawPondScene(rect, gameWidth, gameHeight, waterTop, time);
    return;
    // 荷花池也有自己的畫法
  }
  if (sceneId === 'beach') {
    drawBeachScene(rect, gameWidth, gameHeight, waterTop, time);
    drawPier(rect, gameWidth, waterTop);
    return;
    // 海邊也有自己的畫法
  }
  if (sceneId === 'stream') {
    drawStreamScene(rect, gameWidth, gameHeight, waterTop, time);
    return;
    // 溪邊有自己的畫法（有縱深的樹林、瀑布、石頭和花），畫完就結束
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


  // ----- 遠方的草地和樹 -----
  rect(0, mountainBase, gameWidth, waterTop - mountainBase, '#82c91e');
  for (let x = -2, i = 0; x < gameWidth; x = x + 6, i++) {
    // 每隔 6 格種一棵樹（i 用來讓樹的高低有一點變化）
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

  // ----- 小湖：淡淡的白色波紋，左右輕輕晃動 -----
  for (let i = 0; i < 14; i++) {
    const rx = Math.round((i * 23) % gameWidth + Math.sin(time * 0.8 + i) * 2);
    const ry = Math.round(waterTop + 2 + (i * 17) % Math.max(1, gameHeight - waterTop - 4));
    rect(rx, ry, 3 + (i % 5), 1, 'rgba(255, 255, 255, 0.25)');
  }
}


const SEAT_ROCK_HEIGHT = 4;
// 溪邊右邊有一顆讓角色坐的大石頭，有幾格高（釣魚畫面會把角色往上移這麼多）

function seatHeight(sceneId) {
  // 這個場景的角色要往上移幾格（坐在石頭上）
  if (sceneId === 'stream') {
    return SEAT_ROCK_HEIGHT;
  }
  if (sceneId === 'beach') {
    return PIER_HEIGHT - 1;
    // 海邊：站在碼頭（或船）上
  }
  return 0;
}

const PIER_HEIGHT = 3;
// 海邊的碼頭和船的甲板，比水面高幾格

const SEA_FLOOR = 7;
// 海邊的海底沙子有幾格高（螺在沙子上面爬）



function drawStreamScene(rect, W, H, T, time) {
  // 畫「溪邊」：從遠到近一層一層畫上去，後畫的會蓋住先畫的，看起來就有前後的縱深
  //   rect：畫方塊的小工具；W、H：畫面幾格寬、幾格高；T：水面在第幾格；time：經過幾秒

  function pine(x, baseY, height, dark, light, trunk) {
    // 畫一棵點陣松樹：x 是中間、baseY 是樹的底部、height 是幾格高
    // 左半邊用亮的綠色、右半邊用暗的綠色，看起來有光照到
    const trunkHeight = Math.max(1, Math.round(height / 6));
    rect(x, baseY - trunkHeight, 1, trunkHeight, trunk);
    // 樹幹
    const leafHeight = height - trunkHeight;
    for (let row = 0; row < leafHeight; row++) {
      const fromTop = row / leafHeight;
      // 從樹頂往下的比例（0 是樹頂、1 是最下面）
      const tier = (row % 4) / 4;
      // 每 4 格一層，讓葉子一層一層的（像聖誕樹）
      const half = Math.round((fromTop * 0.75 + tier * 0.25) * height * 0.35);
      // 這一列的葉子往左右各伸出幾格
      const y = baseY - trunkHeight - leafHeight + row;
      rect(x - half, y, half + 1, 1, light);
      rect(x + 1, y, half, 1, dark);
    }
  }

  function rock(x, y, w, h, base, top, shadow) {
    // 畫一顆圓圓的石頭：上面亮、下面暗，四個角削掉一格看起來是圓的
    rect(x + 1, y, w - 2, h, base);
    rect(x, y + 1, w, h - 2, base);
    rect(x + 1, y, w - 2, 1, top);
    rect(x + 1, y + 1, Math.max(1, Math.round(w / 3)), 1, top);
    // 左上角的亮光
    rect(x + 1, y + h - 1, w - 2, 1, shadow);
    rect(x + w - 1, y + 1, 1, h - 2, shadow);
    // 右邊和下面的影子
  }

  function daisy(x, y) {
    // 白色小雛菊：十字形的白色花瓣，中間黃色
    rect(x, y - 1, 1, 1, '#ffffff');
    rect(x - 1, y, 3, 1, '#ffffff');
    rect(x, y + 1, 1, 1, '#ffffff');
    rect(x, y, 1, 1, '#fcc419');
  }

  function pinkFlower(x, y) {
    // 粉紅色的小花
    rect(x, y, 2, 1, '#f783ac');
    rect(x, y + 1, 2, 1, '#e64980');
  }

  // ----- 1. 天空 -----
  rect(0, 0, W, T, '#74c0fc');
  rect(0, T * 0.12, W, T, '#a5d8ff');
  rect(0, T * 0.24, W, T, '#d0ebff');
  // 上深下淺
  const clouds = [[0.12, 0.05, 0.8], [0.55, 0.02, 0.5], [0.82, 0.1, 1.1]];
  for (let i = 0; i < clouds.length; i++) {
    const x = Math.round((W * clouds[i][0] + time * clouds[i][2]) % (W + 20) - 4);
    const y = Math.round(T * clouds[i][1]) + 1;
    rect(x + 2, y, 7, 2, '#ffffff');
    rect(x, y + 2, 11, 2, '#ffffff');
    // 慢慢往右飄的雲
  }

  // ----- 2. 遠方的樹林（淡淡的、小小的，看起來很遠） -----
  const farBase = Math.round(T * 0.5);
  rect(0, farBase, W, T - farBase, '#8cc9a0');
  for (let x = -1, i = 0; x < W + 2; x = x + 3, i++) {
    pine(x, farBase + 1, 7 + (i * 5) % 4, '#7dbb93', '#a3d9b1', '#6f9e7f');
    // 每隔 3 格一棵，高度 7～10 格輪流變化
  }

  // ----- 3. 近一點的樹林（深綠色、比較大，前後交錯） -----
  const midBase = Math.round(T * 0.7);
  rect(0, midBase - 2, W, T - midBase + 2, '#3d8b40');
  for (let x = 1, i = 0; x < W + 4; x = x + 4 + (i * 3) % 3, i++) {
    // 樹和樹之間隔 4～6 格，不要排得太整齊
    if (x < 14) {
      continue;
      // 左邊是石頭小山，不種樹
    }
    pine(x, midBase + (i * 2) % 3, 12 + (i * 7) % 7, '#1f6b2c', '#2f9e44', '#6b4423');
    // 高度 12～18 格、底部高低差一點點，看起來有前有後
  }

  // ----- 4. 樹林裡一閃一閃的光點 -----
  for (let i = 0; i < 10; i++) {
    if (Math.sin(time * 2 + i * 1.9) > 0.3) {
      const x = Math.round((i * 37 + 5) % W);
      const y = Math.round(T * 0.28 + (i * 13) % Math.max(1, T * 0.35));
      rect(x, y, 1, 1, '#fff3bf');
      // 只有一部分的時間亮著，看起來在閃
    }
  }

  // ----- 5. 草地（岸邊） -----
  const grassTop = Math.round(T * 0.76);
  rect(0, grassTop, W, T - grassTop, '#94d82d');
  rect(0, grassTop, W, 1, '#a9e34b');
  // 草地最上面亮一點

  // ----- 6. 左邊的石頭小山和瀑布：水從山頂的大石頭下面流出來，一路流到溪裡 -----
  const fallX = 6;
  // 瀑布的左邊在第幾格（寬 6 格，放在畫面最左邊的石頭小山裡）
  const fallWidth = 6;
  const hillTop = Math.round(T * 0.42);
  // 石頭小山的山頂在哪
  const fallTop = hillTop + 4;
  // 瀑布從山頂的大石頭下面開始流
  const sand = ['#d4a373', '#ecc99b', '#a1724e'];
  const dark = ['#c99a6b', '#e2bb8c', '#966646'];
  // 兩種石頭的顏色：[本體、亮的地方、暗的地方]
  rect(0, hillTop + 2, fallX + fallWidth + 8, T - hillTop - 2, '#a1724e');
  // 小山的底色（石頭和石頭中間的縫）
  rock(-3, hillTop + 1, 10, 9, dark[0], dark[1], dark[2]);
  rock(-2, hillTop + 9, 9, 9, sand[0], sand[1], sand[2]);
  rock(-3, T - 9, 10, 9, dark[0], dark[1], dark[2]);
  // 瀑布左邊的石頭（由上往下疊）
  rock(fallX + fallWidth - 1, hillTop + 3, 8, 8, sand[0], sand[1], sand[2]);
  rock(fallX + fallWidth, hillTop + 10, 9, 9, dark[0], dark[1], dark[2]);
  rock(fallX + fallWidth + 1, T - 8, 10, 8, sand[0], sand[1], sand[2]);
  rock(fallX + fallWidth + 9, T - 5, 7, 5, dark[0], dark[1], dark[2]);
  // 瀑布右邊的石頭（越往下越往右，像山坡）

  const fallColors = ['#a5d8ff', '#e7f5ff', '#ffffff', '#d0ebff', '#e7f5ff', '#74c0fc'];
  // 瀑布每一直條的顏色：中間亮、兩邊暗，看起來是圓圓的一道水
  const fallHeight = T - fallTop;
  for (let col = 0; col < fallWidth; col++) {
    rect(fallX + col, fallTop, 1, fallHeight, fallColors[col]);
    // 一直條、一直條的水
    const speed = 12 + (col % 3) * 4;
    // 每一條流的速度不太一樣，看起來比較自然
    for (let k = 0; k < 2; k++) {
      const y = fallTop + (time * speed + col * 5 + k * fallHeight / 2) % fallHeight;
      rect(fallX + col, y, 1, 2, col === 0 || col === fallWidth - 1 ? '#d0ebff' : '#ffffff');
      // 白色的水痕一直往下流（流到底再從上面出來）
    }
  }
  rock(fallX - 3, hillTop - 1, fallWidth + 6, 6, sand[0], sand[1], sand[2]);
  // 山頂的大石頭：蓋住瀑布的最上面，看起來水是從石頭下面流出來的
  rect(fallX, hillTop + 5, fallWidth, 1, '#74c0fc');
  // 水剛流出來的地方，顏色深一點
  rect(fallX - 1, hillTop - 2, 3, 1, '#74b816');
  rect(fallX + fallWidth - 1, hillTop - 2, 4, 1, '#74b816');
  // 山頂石頭上長的小草

  // ----- 7. 岸邊的花 -----
  const daisies = [[0.34, 6], [0.43, 7], [0.5, 8], [0.6, 7], [0.69, 4], [0.47, 3], [0.95, 4]];
  for (let i = 0; i < daisies.length; i++) {
    daisy(Math.round(W * daisies[i][0]), T - daisies[i][1]);
  }
  pinkFlower(fallX + fallWidth + 17, T - 3);
  pinkFlower(fallX + fallWidth + 20, T - 2);
  pinkFlower(Math.round(W * 0.62), T - 3);
  // 粉紅色的花
  rect(0, T - 1, W, 1, '#8d6e52');
  // 岸邊的泥土

  // ----- 7-2. 岸邊的石頭：有的一半泡在水裡 -----
  const bankRocks = [[0.36, 7, 6], [0.45, 5, 4], [0.52, 8, 6], [0.62, 6, 5]];
  // 每顆石頭的 [位置（畫面寬的幾成）, 寬度, 高度]
  for (let i = 0; i < bankRocks.length; i++) {
    const x = Math.round(W * bankRocks[i][0]);
    const h = bankRocks[i][2];
    rock(x, T - h + 2, bankRocks[i][1], h, '#adb5bd', '#dee2e6', '#868e96');
    // 灰色的石頭，下面兩格泡在水裡
    rect(x + 1, T - h + 1, 2, 1, '#74b816');
    // 石頭上一點青苔
  }

  // ----- 7-3. 角色坐的大石頭（在右邊） -----
  const seatX = W - 24;
  rock(seatX, T - SEAT_ROCK_HEIGHT - 1, 18, SEAT_ROCK_HEIGHT + 3, sand[0], sand[1], sand[2]);
  // 扁扁的大石頭，角色坐在上面（釣魚畫面會用 seatHeight 把角色往上移）
  rect(seatX + 2, T - SEAT_ROCK_HEIGHT - 2, 3, 1, '#74b816');
  rect(seatX + 13, T - SEAT_ROCK_HEIGHT - 2, 2, 1, '#74b816');
  // 石頭上的一點青苔

  // ----- 8. 溪水：遠的地方淺、近的地方深 -----
  const deep = H - T;
  rect(0, T, W, deep, '#66d9e8');
  rect(0, T + deep * 0.15, W, deep, '#3bc9db');
  rect(0, T + deep * 0.45, W, deep, '#22b8cf');
  rect(0, T + deep * 0.75, W, deep, '#1098ad');
  for (let i = 0; i < 26; i++) {
    const near = ((i * 17) % 100) / 100;
    // 這條水紋離我們多近（0 最遠、1 最近）
    const y = Math.round(T + 2 + near * (deep - 5));
    const length = 2 + Math.round(near * 5);
    // 近的水紋比較長、遠的比較短（有縱深的感覺）
    const speed = 4 + near * 10;
    // 近的水看起來流得比較快
    const x = Math.round(((i * 23) % W + time * speed) % (W + 10) - 5);
    rect(x, y, length, 1, 'rgba(255, 255, 255, 0.4)');
  }
  // 瀑布落下的地方：白色的水花
  for (let i = 0; i < 6; i++) {
    const wobble = Math.round(Math.sin(time * 6 + i) * 1);
    rect(fallX - 1 + i * 2, T + (i % 2) + wobble * 0, 2, 1, '#ffffff');
    rect(fallX + i * 2 + wobble, T + 2, 1, 1, '#e7f5ff');
  }
  // 水邊長青苔的石頭（參考圖二）
  const mossRocks = [[0.47, 4], [0.66, 5]];
  for (let i = 0; i < mossRocks.length; i++) {
    const x = Math.round(W * mossRocks[i][0]);
    rect(x + 1, T - 1, mossRocks[i][1] - 2, 1, '#74b816');
    rect(x, T, mossRocks[i][1], 2, '#868e96');
    rect(x, T, mossRocks[i][1], 1, '#94d82d');
    rect(x + 1, T + 2, mossRocks[i][1] - 2, 1, '#495057');
  }
}


// ---------- 海邊 ----------

function drawBeachScene(rect, W, H, T, time) {
  // ----- 1. 天空：上深下淺 -----
  rect(0, 0, W, T, '#4dabf7');
  rect(0, T * 0.22, W, T, '#74c0fc');
  rect(0, T * 0.42, W, T, '#a5d8ff');
  rect(0, T * 0.55, W, T, '#d0ebff');
  // 太陽（右上角）
  const sunX = W - 14, sunY = 5;
  for (let dy = 0; dy < 7; dy++) for (let dx = 0; dx < 7; dx++) {
    const d = (dx - 3) * (dx - 3) + (dy - 3) * (dy - 3);
    if (d <= 10) rect(sunX + dx, sunY + dy, 1, 1, d <= 4 ? '#fff3bf' : '#ffd43b');
  }
  // 海鷗
  const gulls = [[0.25, 9, 3], [0.38, 6, 2.2]];
  for (const g of gulls) {
    const gx = Math.round((W * g[0] + time * g[2]) % (W + 6) - 3);
    const flap = Math.sin(time * 6 + g[0] * 10) > 0 ? 0 : 1;
    rect(gx, g[1] + flap, 1, 1, '#495057'); rect(gx + 1, g[1] - 1 + flap * 2, 1, 1, '#495057');
    rect(gx + 2, g[1], 1, 1, '#495057');
    rect(gx + 3, g[1] - 1 + flap * 2, 1, 1, '#495057'); rect(gx + 4, g[1] + flap, 1, 1, '#495057');
  }
  // 雲
  const clouds = [[0.08, 0.1, 0.6, 9], [0.5, 0.05, 0.4, 12], [0.7, 0.2, 0.9, 7]];
  for (const c of clouds) {
    const cx = Math.round((W * c[0] + time * c[2]) % (W + 16) - 8);
    const cy = Math.round(T * c[1]) + 3;
    rect(cx + 2, cy, c[3] - 4, 1, '#ffffff');
    rect(cx, cy + 1, c[3], 2, '#ffffff');
    rect(cx + 1, cy + 3, c[3] - 2, 1, '#e7f5ff');
  }

  // ----- 2. 遠方的山和海平線 -----
  const horizon = Math.round(T * 0.62);
  const hills = [[0.02, 9, 7], [0.16, 13, 9], [0.33, 7, 5]];
  // [左邊的位置, 半寬, 高]
  for (const h of hills) {
    const x0 = Math.round(W * h[0]);
    for (let i = -h[1]; i <= h[1]; i++) {
      const top = Math.round(h[2] * (1 - Math.abs(i) / h[1]));
      if (top <= 0) continue;
      rect(x0 + h[1] + i, horizon - top, 1, top, i < 0 ? '#748ffc' : '#5c7cfa');
      rect(x0 + h[1] + i, horizon - top, 1, 1, '#91a7ff');
    }
  }
  // 遠方的海
  rect(0, horizon, W, T - horizon, '#339af0');
  rect(0, horizon, W, 1, '#1c7ed6');
  for (let i = 0; i < 14; i++) {
    // 遠方海面一閃一閃的光
    const x = (i * 29 + Math.round(time * 2)) % W;
    const y = horizon + 2 + (i * 7) % Math.max(1, T - horizon - 3);
    if (Math.sin(time * 3 + i) > 0) rect(x, y, 2, 1, '#a5d8ff');
  }

  // ----- 3. 右邊的沙灘 -----
  const beachTop = Math.round(T * 0.72);
  for (let x = Math.round(W * 0.5); x < W; x++) {
    const t = (x - W * 0.5) / (W * 0.5);
    const y = Math.round(T - (T - beachTop) * Math.min(1, t * 1.6));
    rect(x, y, 1, T - y, '#ffe8a3');
    rect(x, y, 1, 1, '#fff3bf');
  }
  // 沙灘上的貝殼和小點
  const dots = [[0.74, 3], [0.8, 6], [0.88, 2], [0.93, 5], [0.68, 1]];
  for (const d of dots) rect(Math.round(W * d[0]), T - d[1], 1, 1, '#e0b84f');
  rect(Math.round(W * 0.84), T - 4, 2, 1, '#ff8787'); rect(Math.round(W * 0.84), T - 5, 1, 1, '#ffa8a8');
  // 椰子樹
  const palmX = W - 6;
  for (let i = 0; i < 12; i++) rect(palmX + Math.round(Math.sin(i / 4) * 1.5), beachTop - 12 + i, 2, 1, i % 2 ? '#9c6644' : '#7f5539');
  const leaves = [[-6, 1], [-4, -1], [-2, -2], [2, -2], [4, -1], [6, 1], [-5, 2], [5, 2]];
  for (const l of leaves) rect(palmX + l[0], beachTop - 13 + l[1], 3, 1, '#2f9e44');
  rect(palmX - 3, beachTop - 14, 7, 1, '#40c057');
  rect(palmX - 1, beachTop - 12, 2, 2, '#7f5539');

  // ----- 5. 海水：上面淺綠藍、越深越藍 -----
  const deep = H - T;
  rect(0, T, W, deep, '#3bc9db');
  rect(0, T + deep * 0.2, W, deep, '#22b8cf');
  rect(0, T + deep * 0.45, W, deep, '#1c7ed6');
  rect(0, T + deep * 0.72, W, deep, '#1971c2');
  // 海面的浪花：白色的浪一直往左邊推
  for (let x = -6; x < W + 6; x += 6) {
    const wx = Math.round(x - (time * 4) % 6);
    const up = Math.round(Math.sin(time * 2 + x * 0.4));
    rect(wx, T - 1 + up, 3, 1, '#ffffff');
    rect(wx + 1, T - 2 + up, 1, 1, '#e3fafc');
  }
  // 水裡的光線
  for (let i = 0; i < 5; i++) {
    const x = Math.round(W * (0.1 + i * 0.2) + Math.sin(time * 0.5 + i) * 2);
    for (let y = 0; y < deep * 0.5; y += 2) rect(x + Math.round(y / 6), T + 2 + y, 1, 1, 'rgba(255, 255, 255, 0.15)');
  }
  // 水紋
  for (let i = 0; i < 18; i++) {
    const y = Math.round(T + 4 + ((i * 37) % 100) / 100 * (deep - 14));
    const x = Math.round(((i * 23) % W + Math.sin(time * 0.8 + i) * 2));
    rect(x, y, 3, 1, 'rgba(255, 255, 255, 0.3)');
  }
  // 泡泡
  for (let i = 0; i < 6; i++) {
    const y = H - 8 - ((time * 6 + i * 23) % (deep - 10));
    const x = Math.round(W * ((i * 0.17 + 0.05) % 1) + Math.sin(time * 2 + i) * 1);
    rect(x, Math.round(y), 1, 1, 'rgba(255, 255, 255, 0.6)');
  }

  // ----- 6. 海底：沙子、海草、珊瑚、石頭（螺在這裡爬） -----
  const floor = H - SEA_FLOOR;
  for (let x = 0; x < W; x++) {
    const bump = Math.round(Math.sin(x * 0.3) * 0.8);
    rect(x, floor + bump, 1, H - floor, '#e9c46a');
    rect(x, floor + bump, 1, 1, '#f4d58d');
  }
  for (let i = 0; i < 16; i++) rect((i * 19) % W, floor + 2 + (i % 3), 1, 1, '#c9a227');
  // 海草（左右搖擺）
  const weeds = [0.06, 0.2, 0.45, 0.62, 0.9];
  for (let i = 0; i < weeds.length; i++) {
    const x0 = Math.round(W * weeds[i]);
    const tall = 8 + (i * 5) % 6;
    for (let k = 0; k < tall; k++) {
      const sway = Math.round(Math.sin(time * 1.5 + i + k * 0.4) * (k / tall) * 2);
      rect(x0 + sway, floor - k, 1, 1, k % 3 === 0 ? '#2f9e44' : '#40c057');
    }
  }
  // 珊瑚
  const coralX = Math.round(W * 0.3);
  rect(coralX, floor - 4, 1, 4, '#ff6b6b'); rect(coralX - 2, floor - 3, 1, 3, '#ff6b6b');
  rect(coralX + 2, floor - 5, 1, 5, '#ff8787'); rect(coralX - 1, floor - 2, 3, 1, '#ff6b6b');
  // 石頭
  const stones = [[0.12, 5], [0.76, 6]];
  for (const s of stones) {
    const x = Math.round(W * s[0]);
    rect(x + 1, floor - 2, s[1] - 2, 1, '#adb5bd');
    rect(x, floor - 1, s[1], 2, '#868e96');
  }
  // 海星
  const starX = Math.round(W * 0.55);
  rect(starX, floor + 1, 3, 1, '#ff922b'); rect(starX + 1, floor, 1, 3, '#ff922b');
}

function drawPier(rect, W, T) {
  // 畫右邊的木頭碼頭：開場時小動物站在這裡，再跳上船
  const pierX = W - 18, pierW = 18;
  rect(pierX, T - PIER_HEIGHT, pierW, 2, '#b08968');
  rect(pierX, T - PIER_HEIGHT, pierW, 1, '#ddb892');
  for (let x = pierX + 3; x < pierX + pierW; x += 4) rect(x, T - PIER_HEIGHT, 1, 2, '#9c6644');
  for (const px of [pierX + 1, pierX + 8, pierX + 15]) {
    rect(px, T - PIER_HEIGHT + 2, 2, 2, '#7f5539');
    rect(px, T, 2, 7, 'rgba(127, 85, 57, 0.6)');
  }
}


// ---------- 荷花池 ----------

const LILY_PAD_SPOTS = [0.13, 0.38, 0.62];
// 荷花池水面上的三片荷葉，在畫面寬的幾成（青蛙坐在荷葉上）

const LILY_PAD_WIDTH = 20;
// 一片荷葉有幾格寬

function lilyPadX(W, index) {
  // 第 index 片荷葉的中間在哪裡（格）；W 是畫面有幾格寬
  return Math.round(W * LILY_PAD_SPOTS[index]);
}

function drawPondScene(rect, W, H, T, time) {
  // ----- 1. 天空：上深下淺 -----
  rect(0, 0, W, T, '#74c0fc');
  rect(0, T * 0.25, W, T, '#a5d8ff');
  rect(0, T * 0.5, W, T, '#d0ebff');
  // 雲：慢慢往右飄（[左右位置, 上下位置, 速度, 寬度]）
  const clouds = [[0.1, 0.12, 0.6, 10], [0.55, 0.06, 0.4, 13]];
  for (let i = 0; i < clouds.length; i++) {
    const c = clouds[i];
    const cx = Math.round((W * c[0] + time * c[2]) % (W + 16) - 8);
    const cy = Math.round(T * c[1]) + 3;
    rect(cx + 2, cy, c[3] - 4, 1, '#ffffff');
    rect(cx, cy + 1, c[3], 2, '#ffffff');
  }

  // ----- 2. 遠方的小丘和柳樹 -----
  const base = Math.round(T * 0.66);
  // 小丘的底在哪裡
  for (let x = 0; x < W; x++) {
    const h = Math.round(3 + Math.sin(x * 0.09) * 2 + Math.sin(x * 0.23));
    // 用 sin 讓小丘高高低低
    rect(x, base - h, 1, h, '#b2f2bb');
  }
  rect(0, base, W, T - base, '#8ce99a');
  const willows = [0.08, 0.36, 0.62, 0.9];
  // 四棵柳樹在畫面寬的幾成
  const crown = [3, 5, 6, 7, 7, 6, 5];
  // 樹冠每一排左右各幾格寬（上窄、中間寬）
  for (let i = 0; i < willows.length; i++) {
    const x = Math.round(W * willows[i]);
    const top = base - 16;
    rect(x, top + 6, 2, 12, '#7f5539');
    // 樹幹
    for (let r = 0; r < crown.length; r++) {
      rect(x + 1 - crown[r], top + r, crown[r] * 2, 1, r < 2 ? '#69db7c' : '#51cf66');
      // 樹冠
    }
    for (let k = -6; k <= 6; k += 2) {
      const length = 6 + ((k + 7) * 3) % 5;
      // 每一條柳條垂下來幾格（長長短短）
      for (let r = 0; r < length; r++) {
        const sway = Math.round(Math.sin(time * 1.2 + k + r * 0.3) * 0.6);
        // 柳條被風吹得輕輕擺動
        rect(x + 1 + k + sway, top + 6 + r, 1, 1, (k + r) % 3 ? '#40c057' : '#2f9e44');
      }
    }
  }

  // ----- 3. 岸邊的草地和蘆葦 -----
  const bank = Math.round(T * 0.82);
  rect(0, bank, W, T - bank, '#69db7c');
  rect(0, bank, W, 1, '#8ce99a');
  for (let i = 0; i < 9; i++) {
    const x = Math.round((i * 31 + 3) % W);
    const h = 6 + i % 4;
    rect(x, T - h, 1, h, '#2b8a3e');
    // 蘆葦的莖
    rect(x, T - h - 2, 1, 2, '#9c6644');
    // 蘆葦頂端咖啡色的穗
  }
  rect(0, T - 1, W, 1, '#5c940d');
  // 岸邊深綠色的邊

  // ----- 4. 池水：綠藍色，越深越暗 -----
  const deep = H - T;
  rect(0, T, W, deep, '#63e6be');
  rect(0, T + deep * 0.15, W, deep, '#38d9a9');
  rect(0, T + deep * 0.45, W, deep, '#20c997');
  rect(0, T + deep * 0.75, W, deep, '#12b886');
  for (let i = 0; i < 16; i++) {
    const y = Math.round(T + 4 + ((i * 37) % 100) / 100 * (deep - 10));
    const x = Math.round((i * 23) % W + Math.sin(time * 0.8 + i) * 2);
    rect(x, y, 3, 1, 'rgba(255, 255, 255, 0.3)');
    // 淡淡的水紋，左右輕輕晃
  }

  // ----- 5. 池底的泥土、荷花的莖 -----
  const floor = H - 5;
  rect(0, floor, W, 5, '#8d6e52');
  rect(0, floor, W, 1, '#a1887f');
  for (let i = 0; i < 5; i++) {
    const x = Math.round(W * (0.08 + i * 0.21));
    for (let y = T + 4; y < floor; y++) {
      rect(x + Math.round(Math.sin(y * 0.15 + i) * 0.8), y, 1, 1, 'rgba(47, 158, 68, 0.45)');
      // 彎彎的莖，從池底長上來
    }
  }

  // ----- 6. 水面上的荷花和荷葉 -----
  drawLotus(rect, Math.round(W * 0.26), T + 1);
  drawLotus(rect, Math.round(W * 0.5), T + 1);
  for (let i = 0; i < LILY_PAD_SPOTS.length; i++) {
    drawLilyPad(rect, lilyPadX(W, i), T, LILY_PAD_WIDTH);
  }
}

function drawLilyPad(rect, cx, T, w) {
  // 畫一片荷葉：浮在水面上，扁扁的橢圓，右上方有一個缺口
  const half = w / 2;
  for (let r = 0; r < 4; r++) {
    const rowHalf = Math.round(half * Math.sqrt(1 - Math.pow((r - 1.5) / 2.2, 2)));
    // 橢圓每一排的寬度（中間寬、上下窄）
    let color = '#40c057';
    if (r === 0) {
      color = '#69db7c';
      // 最上面比較亮
    } else if (r === 3) {
      color = '#2b8a3e';
      // 最下面比較暗
    }
    rect(cx - rowHalf, T - 1 + r, rowHalf * 2, 1, color);
  }
  rect(cx + 2, T - 1, 2, 2, '#63e6be');
  // 荷葉的缺口（看得到下面的水）
  rect(cx - half + 3, T, 3, 1, '#8ce99a');
  // 反光
}

function drawLotus(rect, x, T) {
  // 畫一朵粉紅色的荷花
  rect(x - 1, T - 5, 3, 1, '#f783ac');
  rect(x - 2, T - 4, 5, 2, '#faa2c1');
  rect(x - 3, T - 3, 1, 2, '#f783ac');
  rect(x + 3, T - 3, 1, 2, '#f783ac');
  // 花瓣
  rect(x, T - 6, 1, 1, '#fcc2d7');
  rect(x - 1, T - 2, 3, 1, '#fff3bf');
  // 花心
  rect(x, T - 1, 1, 2, '#2f9e44');
  // 莖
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
