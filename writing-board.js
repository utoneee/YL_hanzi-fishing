// ==========================================================
// writing-board.js：第二關（描寫）和第三關（抄寫）共用的「寫字板」程式
// 兩關都是在田字格上用手指寫字，所以畫線、接收手指、計算距離、按鈕這些都一樣，放在這裡共用
//
// 怎麼用：
//   1. 在關卡頁面「主要程式」的 <script> 前面加上 <script src="writing-board.js"></script>
//   2. 關卡自己要準備好這些變數（名字要一樣）：
//      canvas、ctx（畫布和畫筆）、boardSize、padding（寫字板大小）、userStrokes、currentStroke、
//      activePointerId、strokeResults、isAnimating、characterData、messageBox、charButtonsBox、
//      TEST_CHARACTERS、currentCharacter
//   3. 關卡自己的設定：START_END_LIMIT、AVERAGE_LIMIT、MIN_LENGTH_RATIO、MIN_STROKE_LENGTH（評分寬鬆度）、
//      BOARD_SPACE_BELOW、BOARD_MIN_SIZE（寫字板大小）、START_MESSAGE（開始的提示）
//   4. 關卡自己要寫的函式：redraw（重畫）、applyBoardSize、selectCharacter、checkAnswer（評分）
//   5. 變數都準備好之後，呼叫一次 setupFingerInput()，開始接收手指
// ==========================================================


// ---------- 1. 寫字板的大小 ----------

function calculateBoardSize() {
  // 這個「函式」負責算出田字格要多大
  const widthLimit = window.innerWidth - 64;
  // 螢幕寬度扣掉左右留白和邊框
  let heightLimit = window.innerHeight - BOARD_SPACE_BELOW;
  // 螢幕高度扣掉上下其他東西的空間
  if (FISH_CHARACTER !== null) {
    heightLimit = heightLimit + 60;
    // 從釣魚過來的：上面沒有選字按鈕，格子可以大一點
  }
  // 螢幕高度扣掉標題、選字按鈕、功能按鈕的空間
  let size = Math.min(widthLimit, heightLimit, 520);
  // 取三個數字中最小的，最大不超過 520 像素
  if (size < BOARD_MIN_SIZE) {
    // 如果算出來太小（例如手機橫放）
    size = BOARD_MIN_SIZE;
    // 至少保持 260 像素，免得格子太小寫不了
  }
  size = Math.max(BOARD_SMALLEST, size - boardShrink);
  // 再扣掉「放不下時要縮小的量」（fitBoardToScreen 量出來的），但不要小於 BOARD_SMALLEST
  return Math.floor(size);
  // 去掉小數點後回傳
}


let boardShrink = 0;
// 田字格要再縮小幾像素，整個框框才放得進螢幕（一開始是 0）

const BOARD_SMALLEST = 170;
// 田字格最小 170 像素（再小就很難寫了）

function fitBoardToScreen() {
  // 量一量整個框框有沒有超出螢幕：超出就把田字格縮小，有多的空間就放大回來，讓小朋友不用上下捲動
  const panel = document.querySelector('.level-panel');
  if (!panel) {
    return;
  }
  panel.style.zoom = '';
  // 先恢復原本大小再量
  const over = panel.offsetHeight + 26 - window.innerHeight;
  // 框框的高度，加上上下留白和影子（26），比螢幕高多少（負的代表還有空間）
  if (over > 0 || (over < -8 && boardShrink > 0)) {
    const fullSize = calculateBoardSizeWithoutShrink();
    // 不縮小的話，田字格原本有多大
    const newShrink = Math.min(Math.max(0, boardShrink + over), Math.max(0, fullSize - BOARD_SMALLEST));
    // 超出多少就縮多少（最多縮到 BOARD_SMALLEST）；有多的空間就把之前縮的還回來
    if (newShrink !== boardShrink) {
      boardShrink = newShrink;
      applyBoardSize();
      // 用新的大小重新排田字格
    }
  }
  const stillOver = panel.offsetHeight + 26 - window.innerHeight;
  if (stillOver > 0) {
    panel.style.zoom = (window.innerHeight / (panel.offsetHeight + 26)).toFixed(3);
    // 田字格已經縮到最小還是放不下（很矮的螢幕）：整個框框一起縮小
  }
}

function calculateBoardSizeWithoutShrink() {
  // 不扣掉縮小量時，田字格原本有多大
  const saved = boardShrink;
  boardShrink = 0;
  const size = calculateBoardSize();
  boardShrink = saved;
  return size;
}

function watchPanelSize() {
  // 框框的大小一改變（例如答對後多了星星和文字、手機轉向），就重新量一次
  const panel = document.querySelector('.level-panel');
  let waiting = false;
  const check = function () {
    if (waiting) {
      return;
    }
    waiting = true;
    requestAnimationFrame(function () {
      waiting = false;
      fitBoardToScreen();
    });
    // 等畫面排好再量（requestAnimationFrame：下一次畫畫面之前）
  };
  if (window.ResizeObserver && panel) {
    new ResizeObserver(check).observe(panel);
    // ResizeObserver：框框大小改變時通知我們
  }
  window.addEventListener('resize', check);
  check();
}


// ---------- 2. 座標換算（螢幕上的點 ↔ 字的座標） ----------

function screenToChar(screenX, screenY) {
  // 把「螢幕上的點」換成「字的座標」
  const t = HanziWriter.getScalingTransform(boardSize, boardSize, padding);
  // 請 Hanzi Writer 告訴我們它是怎麼縮放的：t.scale 是縮放倍數，t.x、t.y 是位移
  return {
    x: (screenX - t.x) / t.scale,
    // 先扣掉位移，再除以縮放倍數
    y: (boardSize - t.y - screenY) / t.scale
    // y 要上下顛倒，所以用「總高度」去減
  };
}

function charToScreen(point) {
  // 反過來：把「字的座標」換回「螢幕上的點」，畫線的時候用
  const t = HanziWriter.getScalingTransform(boardSize, boardSize, padding);
  // 一樣先拿到縮放資訊
  return {
    x: point.x * t.scale + t.x,
    // 乘上縮放倍數，再加回位移
    y: boardSize - t.y - point.y * t.scale
    // y 一樣要上下顛倒回來
  };
}

function getPointFromEvent(event) {
  // 從「手指碰觸事件」拿到手指的位置，並換成字的座標
  const rect = canvas.getBoundingClientRect();
  // 取得畫布在螢幕上的位置（左上角在哪裡）
  const shrink = boardSize / rect.width;
  // 框框被整個縮小時（zoom），畫布在螢幕上看起來比 boardSize 小，要換算回來（沒縮小時是 1）
  const screenX = (event.clientX - rect.left) * shrink;
  // 手指的 x 減掉畫布左邊 = 手指在畫布裡的 x
  const screenY = (event.clientY - rect.top) * shrink;
  // 手指的 y 減掉畫布上邊 = 手指在畫布裡的 y
  return screenToChar(screenX, screenY);
  // 換成字的座標後回傳
}


// ---------- 3. 畫一筆 ----------

function drawOneStroke(points, color) {
  // 畫出「一筆」：把這一筆的每個點用線連起來
  ctx.strokeStyle = color;
  // 線的顏色
  ctx.lineWidth = boardSize * 0.045;
  // 線的粗細：格子邊長的 4.5%，像粗粗的鉛筆
  ctx.lineCap = 'round';
  // 線的頭尾是圓的
  ctx.lineJoin = 'round';
  // 轉彎的地方也是圓的

  ctx.beginPath();
  // 開始一條新的線
  const first = charToScreen(points[0]);
  // 第一個點換成螢幕座標
  ctx.moveTo(first.x, first.y);
  // 把筆移到第一個點（還沒畫）
  for (let i = 1; i < points.length; i++) {
    // 從第二個點開始
    const p = charToScreen(points[i]);
    // 換成螢幕座標
    ctx.lineTo(p.x, p.y);
    // 從上一個點畫一條線到這個點
  }
  if (points.length === 1) {
    // 如果這一筆只有一個點（手指剛放下去）
    ctx.lineTo(first.x + 0.1, first.y);
    // 畫一條很短的線，讓它看起來像一個圓點
  }
  ctx.stroke();
  // 真正把線畫出來
}


// ---------- 4. 接收手指（或滑鼠）的動作 ----------

// pointer 事件同時支援手指、觸控筆和滑鼠，所以電腦上也能用滑鼠測試

function setupFingerInput() {
  // 開始接收手指的動作（關卡的變數都準備好之後，呼叫一次）
canvas.addEventListener('pointerdown', function (event) {
    // 手指「放到」畫布上時會執行這裡
    if (isAnimating) {
      // 正在播放筆順動畫
      return;
      // 先不給寫，直接結束
    }
    if (activePointerId !== null) {
      // 已經有一根手指在寫了（可能是手掌碰到螢幕）
      return;
      // 忽略這根新的手指
    }
    event.preventDefault();
    // 阻止瀏覽器原本的動作（例如捲動、選取）
    activePointerId = event.pointerId;
    // 記住是哪根手指在寫
    canvas.setPointerCapture(event.pointerId);
    // 就算手指滑出畫布外，也繼續收到這根手指的動作
  
    if (strokeResults !== null) {
      // 如果剛剛已經評分過，又開始寫
      strokeResults = null;
      // 把評分結果清掉，線恢復成黑色（寫的時候不顯示對錯）
      showMessage('繼續寫寫看！');
      // 更新提示文字
    }
  
    setCheckGoesBack(false);
    // 又開始寫了：按鈕變回「確定」
    currentStroke = [getPointFromEvent(event)];
    // 建立新的一筆，裡面先放第一個點
    userStrokes.push(currentStroke);
    // 把這一筆加到「所有筆畫」的清單最後面
    redraw();
    // 重畫畫面
  });
  
  canvas.addEventListener('pointermove', function (event) {
    // 手指在畫布上「移動」時會一直執行這裡
    if (currentStroke === null || event.pointerId !== activePointerId) {
      // 如果現在沒有在寫，或是動的是別根手指
      return;
      // 不理它
    }
    event.preventDefault();
    // 阻止瀏覽器捲動畫面
    currentStroke.push(getPointFromEvent(event));
    // 把手指目前的位置加到這一筆裡
    redraw();
    // 重畫，讓小朋友看到線跟著手指跑
  });
  
  
  canvas.addEventListener('pointerup', finishStroke);
  // 手指正常離開螢幕時，執行 finishStroke
  canvas.addEventListener('pointercancel', finishStroke);
  // 被系統打斷時（例如跳出通知），也執行 finishStroke
  
  canvas.addEventListener('touchmove', function (event) {
    // 額外保險：有些舊的 iPhone / iPad 只看 touch 事件
    event.preventDefault();
    // 在畫布上滑動時，阻止畫面上下捲動
  }, { passive: false });
  // passive: false 是告訴瀏覽器「我會阻止捲動」，不加的話 preventDefault 會沒效
}

function finishStroke(event) {
  // 手指「離開」畫面時要做的事
  if (currentStroke === null || event.pointerId !== activePointerId) {
    // 如果現在沒有在寫，或是離開的是別根手指
    return;
    // 不理它
  }
  if (getStrokeLength(currentStroke) < MIN_STROKE_LENGTH) {
    // 如果這一筆太短（只是點一下）
    userStrokes.pop();
    // 把它從清單最後面拿掉，不算一筆
  }
  currentStroke = null;
  // 這一筆寫完了
  activePointerId = null;
  // 沒有手指在寫了
  redraw();
  // 重畫畫面
}


// ---------- 5. 計算用的小工具 ----------

function distance(a, b) {
  // 算兩個點之間的直線距離（國中學的畢氏定理）
  const dx = a.x - b.x;
  // 橫向差多少
  const dy = a.y - b.y;
  // 直向差多少
  return Math.sqrt(dx * dx + dy * dy);
  // 開根號（dx² + dy²）= 距離
}

function getStrokeLength(points) {
  // 算一筆的總長度：把每兩個相鄰點的距離加起來
  let total = 0;
  // 從 0 開始累加
  for (let i = 1; i < points.length; i++) {
    // 從第二個點開始，跟前一個點比
    total = total + distance(points[i - 1], points[i]);
    // 加上這一小段的長度
  }
  return total;
  // 回傳總長度
}

function closestDistance(pointsA, pointsB) {
  // 兩條線「最靠近的地方」有多近（0 代表有碰到）
  let nearest = Infinity;
  // 先假設無限遠
  for (let i = 0; i < pointsA.length; i++) {
    for (let j = 0; j < pointsB.length; j++) {
      const d = distance(pointsA[i], pointsB[j]);
      // A 線上的一點到 B 線上的一點
      if (d < nearest) {
        nearest = d;
        // 更近就記下來
      }
    }
  }
  return nearest;
}

function makeDensePoints(median) {
  // Hanzi Writer 給的標準筆畫只有幾個「轉折點」，點跟點之間距離很遠
  // 這個函式在它們之間每隔 10 單位補一個點，變成密密麻麻的點，比較好比對
  const result = [];
  // 用來放結果的空清單
  for (let i = 0; i < median.length - 1; i++) {
    // 處理每一段（第 i 個點到第 i+1 個點）
    const start = { x: median[i][0], y: median[i][1] };
    // 這一段的起點（資料裡的格式是 [x, y]，換成 {x, y}）
    const end = { x: median[i + 1][0], y: median[i + 1][1] };
    // 這一段的終點
    const steps = Math.max(1, Math.ceil(distance(start, end) / 10));
    // 這一段要切成幾份（每份大約 10 單位，至少 1 份）
    for (let s = 0; s < steps; s++) {
      // 一份一份補點
      const t = s / steps;
      // t 是「走到這段的幾分之幾」，從 0 慢慢變大
      result.push({
        x: start.x + (end.x - start.x) * t,
        // 起點往終點方向走 t 那麼多的 x
        y: start.y + (end.y - start.y) * t
        // 起點往終點方向走 t 那麼多的 y
      });
    }
  }
  const last = median[median.length - 1];
  // 最後一個轉折點
  result.push({ x: last[0], y: last[1] });
  // 也加進去，才不會漏掉終點
  return result;
  // 回傳補好的點
}

function averageNearestDistance(fromPoints, toPoints) {
  // 對 fromPoints 裡的每個點，找出 toPoints 裡「離它最近」的點有多遠，最後取平均
  // 平均越小，代表兩條線越貼近
  let total = 0;
  // 累加用
  for (let i = 0; i < fromPoints.length; i++) {
    // 每個點都檢查
    let nearest = Infinity;
    // 先假設最近距離是「無限大」
    for (let j = 0; j < toPoints.length; j++) {
      // 跟另一條線的每個點比
      const d = distance(fromPoints[i], toPoints[j]);
      // 算距離
      if (d < nearest) {
        // 如果比目前找到的還近
        nearest = d;
        // 就記下來
      }
    }
    total = total + nearest;
    // 把這個點的最近距離加起來
  }
  return total / fromPoints.length;
  // 除以點的數量 = 平均距離
}

function middlePoint(points) {
  // 一條線的「中間點」：沿著線走，每一小段依照長度平均起來（手指走得快、點比較少的地方也公平計算）
  let total = 0;
  let sumX = 0;
  let sumY = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const piece = distance(points[i], points[i + 1]);
    // 這一小段多長
    sumX = sumX + (points[i].x + points[i + 1].x) / 2 * piece;
    sumY = sumY + (points[i].y + points[i + 1].y) / 2 * piece;
    // 這一小段的中點，乘上長度（越長的段算越多）
    total = total + piece;
  }
  if (total === 0) {
    return { x: points[0].x, y: points[0].y };
    // 只有一個點：中間點就是它
  }
  return { x: sumX / total, y: sumY / total };
}

function shiftPoints(points, dx, dy) {
  // 把一條線整條往右移 dx、往上移 dy（不改原本的線，回傳新的線）
  const result = [];
  for (let i = 0; i < points.length; i++) {
    result.push({ x: points[i].x + dx, y: points[i].y + dy });
  }
  return result;
}

function isStrokeCorrect(userPoints, median) {
  // userPoints：小朋友寫的那一筆
  // median：Hanzi Writer 給的標準筆畫「中心線」
  const standardPoints = makeDensePoints(median);
  // 先把標準線補成密密的點

  const userStart = userPoints[0];
  // 小朋友這一筆的起點
  const userEnd = userPoints[userPoints.length - 1];
  // 小朋友這一筆的終點
  const standardStart = standardPoints[0];
  // 標準筆畫的起點
  const standardEnd = standardPoints[standardPoints.length - 1];
  // 標準筆畫的終點

  // 檢查 1：起點有沒有在正確的位置附近？
  if (distance(userStart, standardStart) > START_END_LIMIT) {
    return false;
    // 離太遠 → 這筆不對（也會抓到「方向寫反」，例如橫線從右寫到左）
  }

  // 檢查 2：終點有沒有在正確的位置附近？
  if (distance(userEnd, standardEnd) > START_END_LIMIT) {
    return false;
    // 離太遠 → 這筆不對
  }

  // 檢查 3：位置有沒有差太多？（直接比，不搬移）
  if (averageNearestDistance(userPoints, standardPoints) > POSITION_LIMIT) {
    return false;
    // 整條線平均離標準線太遠 → 寫錯地方
  }
  if (averageNearestDistance(standardPoints, userPoints) > POSITION_LIMIT) {
    return false;
    // 標準線有一大段離小朋友的線太遠 → 寫錯地方
  }

  // 檢查 4：形狀像不像？先把小朋友的線「搬到」標準線的位置，再比形狀
  // 這樣稍微寫高一點、低一點、斜一點，不會被位置和形狀重複扣分
  // （例如標準字「右」的口是斜斜的、底下那一橫比較高，小朋友寫成平平的方框也沒關係）
  const userMiddle = middlePoint(userPoints);
  const standardMiddle = middlePoint(standardPoints);
  const shifted = shiftPoints(userPoints, standardMiddle.x - userMiddle.x, standardMiddle.y - userMiddle.y);
  // 搬移後的小朋友的線：中間點跟標準線的中間點重疊
  if (averageNearestDistance(shifted, standardPoints) > AVERAGE_LIMIT) {
    return false;
    // 搬過去以後還是差很多 → 形狀不對（中間歪掉或亂畫）
  }
  if (averageNearestDistance(standardPoints, shifted) > AVERAGE_LIMIT) {
    return false;
    // 標準線有一大段沒描到 → 例如「豎折」只畫成一條斜線
  }

  // 檢查 5：長度夠不夠？
  if (getStrokeLength(userPoints) < getStrokeLength(standardPoints) * MIN_LENGTH_RATIO) {
    return false;
    // 寫得太短 → 例如只描了一小段就停了
  }

  return true;
  // 五項都通過 → 這一筆寫對了
}


// ---------- 6. 打勾按鈕：「確定」和「回去」 ----------

// 從釣魚過來時，按下「確定」看完星星，打勾按鈕會原地變成釣竿小圖示＋「回去」
// 孩子的手指就在那裡，不用到畫面最上面找按鈕；如果又開始寫或擦，會變回打勾

const checkButton = document.getElementById('checkButton');
const CHECK_BUTTON_HTML = checkButton.innerHTML;
// 記下打勾按鈕原本的樣子，等一下要變回來
let checkGoesBack = false;
// 現在按下這個按鈕，是「回去釣魚」（true）還是「確定」（false）

function setCheckGoesBack(goesBack) {
  // 切換打勾按鈕的功能和樣子
  checkGoesBack = goesBack;
  if (goesBack) {
    checkButton.innerHTML = '<span class="back-icon">' + backButtonLabel() + '</span><span class="back-text">回去</span>';
    // 從釣魚來的是釣竿、從記錄本來的是記錄本（backButtonLabel 在 game-data.js 裡）
    checkButton.style.background = '#20c997';
    // 湖水綠的「回去釣魚」
  } else {
    checkButton.innerHTML = CHECK_BUTTON_HTML;
    checkButton.style.background = '';
    // 變回原本的綠色打勾（'' 代表用 CSS 裡寫的顏色）
  }
}

function onCheckButton() {
  if (checkGoesBack) {
    backToFishing();
    // 現在是「回去釣魚」
  } else {
    checkAnswer();
    // 現在是「確定」
  }
}


// ---------- 7. 擦掉、重寫、提示文字 ----------

function undoLastStroke() {
  // 「擦掉上一筆」
  if (isAnimating) {
    return;
    // 動畫播放中先不處理
  }
  setCheckGoesBack(false);
  // 按鈕變回「確定」
  userStrokes.pop();
  // 把清單最後一筆拿掉
  strokeResults = null;
  // 清掉評分結果
  showMessage('擦掉一筆了');
  redraw();
  // 重畫
}

function clearAllStrokes() {
  // 「全部重寫」
  if (isAnimating) {
    return;
    // 動畫播放中先不處理
  }
  setCheckGoesBack(false);
  // 按鈕變回「確定」
  userStrokes = [];
  // 清單變成空的
  strokeResults = null;
  // 清掉評分結果
  showMessage(START_MESSAGE);
  // 每一關自己的開始提示（START_MESSAGE 寫在各關的設定裡）
  redraw();
  // 重畫（畫布會變乾淨）
}

function showMessage(text) {
  // 在提示區顯示文字（text 裡可以有 <br> 換行）
  messageBox.innerHTML = text;
}


// ---------- 8. 上面選字的按鈕 ----------

function updateCharButtons() {
  // 讓目前選到的字按鈕變成黃色
  const buttons = charButtonsBox.children;
  // 拿到所有選字按鈕
  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].textContent === currentCharacter) {
      // 如果按鈕上的字就是目前的字
      buttons[i].classList.add('selected');
      // 加上「選到了」的樣子
    } else {
      buttons[i].classList.remove('selected');
      // 其他按鈕拿掉「選到了」的樣子
    }
  }
}

function createCharButtons() {
  if (FISH_CHARACTER !== null) {
    return;
    // 從釣魚過來的：只練一個字，不用做選字按鈕
    // （回去釣魚：評分後，打勾按鈕會變成「回去」）
  }
  // 依照 TEST_CHARACTERS 清單，自動做出選字按鈕
  for (let i = 0; i < TEST_CHARACTERS.length; i++) {
    const character = TEST_CHARACTERS[i];
    // 取出第 i 個字
    const button = document.createElement('button');
    // 建立一個新的按鈕
    button.textContent = character;
    // 按鈕上顯示這個字
    button.className = 'char-button pixel-button';
    // 套用 .char-button 的樣子
    button.addEventListener('click', function () {
      // 按下這個按鈕時
      selectCharacter(character);
      // 切換到這個字
    });
    charButtonsBox.appendChild(button);
    // 把按鈕放進畫面
  }
}


// ---------- 9. 左上角的「回去」小按鈕 ----------
// 寫到一半想離開時，不用先按打勾評分，按左上角這個小按鈕就能回去（這一次寫的不會記錄）
// 從釣魚來的是釣竿小圖示、從記錄本來的是記錄本小圖示（backButtonLabel 在 game-data.js 裡）

function setupQuitButton() {
  const button = document.createElement('button');
  // 做一個新的按鈕
  button.className = 'quit-button';
  // 樣子寫在 writing-board.css 的 .quit-button
  button.setAttribute('aria-label', '回去');
  // 給看不到畫面的人用的說明
  button.innerHTML = backButtonLabel();
  // 放進小圖示
  button.addEventListener('click', backToFishing);
  // 按下去就回去（backToFishing 在 game-data.js 裡）
  document.querySelector('.level-panel').appendChild(button);
  // 放進題目區（CSS 會把它擺在左上角）
}

setupQuitButton();
// 載入這個檔案時就把按鈕放上去（這個檔案放在網頁內容的後面載入，題目區已經存在了）
